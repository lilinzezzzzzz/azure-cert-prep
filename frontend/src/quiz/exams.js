// Shared exam identities; existing AZ-104 storage identity must remain stable.
export const exams = {
  'az-104': { code: 'AZ-104', label: 'Azure 管理员', credential: 'Administrator Associate', domainIds: ['identity', 'storage', 'compute', 'network', 'monitor'] },
  'dp-300': { code: 'DP-300', label: 'Azure 数据库管理员', credential: 'Database Administrator Associate', domainIds: ['platform', 'security', 'performance', 'automation', 'recovery'] },
};

export function examFor(id) {
  if (!Object.hasOwn(exams, id)) throw new Error('不支持的考试题库');
  return exams[id];
}

export function progressKey(id) {
  examFor(id);
  return `azure-cert-prep:${id.replace('-', '')}:v1`;
}
