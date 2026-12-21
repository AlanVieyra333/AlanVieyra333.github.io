/** Stable identifiers for the portfolio content. */
export const EXPERIENCE_IDS = ['veradat', 'banamex', 'telcel', 'freelance-compliance', 'independent-mobile'] as const;
export type ExperienceId = (typeof EXPERIENCE_IDS)[number];
export const METRIC_IDS = ['pipelines', 'microservices', 'clusters', 'deploy', 'automation', 'reach'] as const;
export type MetricId = (typeof METRIC_IDS)[number];
export const STACK_GROUP_IDS = ['cloud', 'platform', 'delivery', 'development', 'data', 'quality'] as const;
export type StackGroupId = (typeof STACK_GROUP_IDS)[number];
export const CREDENTIAL_GROUP_IDS = ['education', 'certifications', 'competitions', 'languages'] as const;
export type CredentialGroupId = (typeof CREDENTIAL_GROUP_IDS)[number];
export const PROJECT_IDS = ['resume', 'pension-estimator', 'portfolio'] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];
