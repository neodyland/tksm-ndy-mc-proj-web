console.log(process.env.GITEA_REPOSITORY);
module.exports = {
    platform: "gitea",
    endpoint: process.env.RENOVATE_ENDPOINT,

    // 実行元のリポジトリだけを更新
    repositories: [process.env.GITEA_REPOSITORY],

    onboarding: true,
    requireConfig: false,

    packageRules: [
        {
            matchUpdateTypes: ["patch", "minor"],
            automerge: true,
            automergeType: "pr",
        },
    ],
};
