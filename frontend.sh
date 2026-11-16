#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
SERVER_SCRIPT="$PROJECT_ROOT/scripts/server.mjs"
RUN_DIR="${FRONTEND_RUNTIME_DIR:-$PROJECT_ROOT/.runtime}"
case "$RUN_DIR" in /*) ;; *) RUN_DIR="$PROJECT_ROOT/$RUN_DIR" ;; esac
PID_FILE="$RUN_DIR/frontend.pid"
LOG_FILE="$RUN_DIR/frontend.log"
LOCK_DIR="$RUN_DIR/frontend.lock"
NODE_BIN=''
managed_pid=''
managed_birth=''
managed_port=''
managed_node=''

usage() {
  cat <<'HELP'
用法：./frontend.sh {start|status|stop|restart}
  start    后台启动服务，自动使用 .nvmrc 指定的 Node
  status   查看本脚本管理的服务状态
  stop     优雅停止本脚本启动的服务
  restart  重启服务，默认沿用已记录的端口

默认地址：http://127.0.0.1:4173
更换端口：QUIZ_PORT=4180 ./frontend.sh start
HELP
}

process_birth() {
  TZ=UTC LC_ALL=C ps -p "$1" -o lstart= 2>/dev/null | sed 's/^[[:space:]]*//;s/[[:space:]]*$//'
}

load_state() {
  [[ -f "$PID_FILE" ]] || return 1
  {
    IFS= read -r managed_pid &&
    IFS= read -r managed_birth &&
    IFS= read -r managed_port &&
    IFS= read -r managed_node
  } < "$PID_FILE" || return 1
  [[ "$managed_pid" =~ ^[1-9][0-9]*$ && -n "$managed_birth" && -n "$managed_node" ]] || return 1
  valid_port "$managed_port"
}

valid_port() {
  [[ "$1" =~ ^[1-9][0-9]{0,4}$ ]] && [[ "$1" -le 65535 ]]
}

owned_process() {
  kill -0 "$managed_pid" 2>/dev/null || return 1
  [[ "$(process_birth "$managed_pid")" == "$managed_birth" ]] || return 1
  local command state
  command="$(LC_ALL=C ps -ww -p "$managed_pid" -o command= 2>/dev/null)" || return 1
  state="$(LC_ALL=C ps -p "$managed_pid" -o stat= 2>/dev/null)" || return 1
  [[ "$state" != *Z* && "$state" != *X* ]] || return 1
  [[ "$command" == "$managed_node $SERVER_SCRIPT" ]]
}

service_ready() {
  lsof -nP -a -p "$managed_pid" -iTCP:"$managed_port" -sTCP:LISTEN -t >/dev/null 2>&1 &&
    curl --noproxy '*' --connect-timeout 1 --max-time 1 --fail --silent \
      "http://127.0.0.1:$managed_port/data/az-104.json" >/dev/null 2>&1
}

prepare_node() {
  local nvm_script="${NVM_DIR:-$HOME/.nvm}/nvm.sh"
  if [[ ! -s "$nvm_script" ]]; then
    printf '未找到 nvm：%s。请先安装或设置 NVM_DIR。\n' "$nvm_script" >&2
    return 1
  fi
  # nvm 在未设置的环境变量上不使用本脚本的 nounset 约束。
  set +u
  # shellcheck source=/dev/null
  if ! . "$nvm_script" --no-use; then
    set -u
    printf '无法加载 nvm：%s\n' "$nvm_script" >&2
    return 1
  fi
  if ! nvm use --silent; then
    set -u
    printf '无法使用 .nvmrc 指定的 Node，请在项目根目录执行 nvm install。\n' >&2
    return 1
  fi
  set -u
  NODE_BIN="$(command -v node)"
}

release_lock() {
  if [[ -f "$LOCK_DIR/owner" && "$(cat "$LOCK_DIR/owner")" == "$$" ]]; then
    rm -f "$LOCK_DIR/owner"
    rmdir "$LOCK_DIR" 2>/dev/null || true
  fi
}

acquire_lock() {
  mkdir -p "$RUN_DIR"
  local attempt=0
  until mkdir "$LOCK_DIR" 2>/dev/null; do
    attempt=$((attempt + 1))
    if [[ "$attempt" -ge 50 ]]; then
      printf '其他管理操作正在执行，或存在残留锁：%s\n确认没有 frontend.sh 管理操作运行后再清理该锁目录。\n' "$LOCK_DIR" >&2
      return 1
    fi
    sleep 0.1
  done
  printf '%s\n' "$$" > "$LOCK_DIR/owner"
  trap release_lock EXIT
  trap 'exit 130' INT
  trap 'exit 143' TERM
}

port_in_use() {
  lsof -nP -iTCP:"$1" -sTCP:LISTEN -t >/dev/null 2>&1
}

start_service() {
  local port="$1"
  if load_state && owned_process; then
    if service_ready; then
      printf '服务已运行：http://127.0.0.1:%s（PID %s）\n' "$managed_port" "$managed_pid"
      return 0
    fi
    printf '已记录进程仍存在，但服务尚未就绪；请查看日志：%s\n' "$LOG_FILE" >&2
    return 1
  fi
  if port_in_use "$port"; then
    printf '端口 %s 已被其他进程占用，未停止或接管该进程。\n' "$port" >&2
    return 1
  fi
  [[ -n "$NODE_BIN" ]] || prepare_node
  printf '\n--- 启动 %s · 端口 %s ---\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$port" >> "$LOG_FILE"
  # 独立进程会话与文件描述符，确保启动终端退出后服务仍运行。
  managed_pid="$(QUIZ_PORT="$port" "$NODE_BIN" --input-type=module - "$NODE_BIN" "$SERVER_SCRIPT" "$LOG_FILE" <<'NODE'
import { spawn } from 'node:child_process';
import { closeSync, openSync } from 'node:fs';
const [node, script, logFile] = process.argv.slice(2);
const log = openSync(logFile, 'a');
const child = spawn(node, [script], { detached: true, stdio: ['ignore', log, log] });
closeSync(log);
child.once('error', (error) => { console.error(`无法启动后台进程：${error.message}`); process.exitCode = 1; });
child.once('spawn', () => { console.log(child.pid); child.unref(); });
NODE
)"
  managed_birth="$(process_birth "$managed_pid")" || managed_birth=''
  if [[ -z "$managed_birth" ]]; then
    rm -f "$PID_FILE"
    printf '启动进程已退出，请检查日志：%s\n' "$LOG_FILE" >&2
    tail -n 12 "$LOG_FILE" >&2
    return 1
  fi
  managed_port="$port"
  managed_node="$NODE_BIN"
  local pending="$PID_FILE.pending.$$"
  printf '%s\n' "$managed_pid" "$managed_birth" "$managed_port" "$managed_node" > "$pending"
  mv -f "$pending" "$PID_FILE"
  local attempt=0
  while [[ "$attempt" -lt 50 ]]; do
    if ! kill -0 "$managed_pid" 2>/dev/null; then break; fi
    if owned_process && service_ready; then
      printf '已启动：http://127.0.0.1:%s（PID %s）\n日志：%s\n' "$managed_port" "$managed_pid" "$LOG_FILE"
      return 0
    fi
    attempt=$((attempt + 1))
    sleep 0.1
  done
  if owned_process; then stop_service >/dev/null || true; else rm -f "$PID_FILE"; fi
  printf '启动失败，请检查日志：%s\n' "$LOG_FILE" >&2
  tail -n 12 "$LOG_FILE" >&2
  return 1
}

stop_service() {
  if ! load_state || ! owned_process; then
    rm -f "$PID_FILE"
    printf '服务未运行（无有效的本项目进程记录）。\n'
    return 0
  fi
  local stopping_pid="$managed_pid" attempt=0
  kill -TERM "$stopping_pid" 2>/dev/null || true
  while owned_process && [[ "$attempt" -lt 50 ]]; do
    attempt=$((attempt + 1))
    sleep 0.1
  done
  if owned_process; then
    printf '进程 %s 尚未退出，保留进程记录；请检查日志：%s\n' "$stopping_pid" "$LOG_FILE" >&2
    return 1
  fi
  rm -f "$PID_FILE"
  printf '已停止服务（PID %s）。\n' "$stopping_pid"
}

status_service() {
  if load_state && owned_process; then
    if service_ready; then
      printf '运行中：http://127.0.0.1:%s（PID %s）\n日志：%s\n' "$managed_port" "$managed_pid" "$LOG_FILE"
      return 0
    fi
    printf '进程存在但服务未就绪（PID %s），日志：%s\n' "$managed_pid" "$LOG_FILE" >&2
    return 1
  fi
  printf '服务未运行（无有效的本项目进程记录）。\n'
  return 3
}

if [[ $# -ne 1 ]]; then usage; exit 2; fi
case "$1" in start|status|stop|restart) ;; -h|--help) usage; exit 0 ;; *) usage >&2; exit 2 ;; esac
cd "$PROJECT_ROOT"
for tool in ps lsof curl; do command -v "$tool" >/dev/null || { printf '缺少系统工具：%s\n' "$tool" >&2; exit 1; }; done
if ! process_birth "$$" >/dev/null; then
  printf '无法读取系统进程信息，未启动或停止任何服务。请在允许执行 ps 的本机终端运行。\n' >&2
  exit 1
fi
if [[ "$1" == status ]]; then status_service; exit $?; fi
umask 077
acquire_lock
case "$1" in
  start)
    target_port="${QUIZ_PORT:-4173}"
    valid_port "$target_port" || { printf 'QUIZ_PORT 必须为 1–65535 的整数。\n' >&2; exit 2; }
    start_service "$target_port"
    ;;
  stop) stop_service ;;
  restart)
    target_port="${QUIZ_PORT:-}"
    if [[ -z "$target_port" ]] && load_state; then target_port="$managed_port"; fi
    target_port="${target_port:-4173}"
    valid_port "$target_port" || { printf 'QUIZ_PORT 必须为 1–65535 的整数。\n' >&2; exit 2; }
    if port_in_use "$target_port" && ! { load_state && owned_process && [[ "$managed_port" == "$target_port" ]]; }; then
      printf '目标端口 %s 已被其他进程占用，保留当前服务。\n' "$target_port" >&2
      exit 1
    fi
    prepare_node
    stop_service
    start_service "$target_port"
    ;;
esac
