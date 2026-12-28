import { defineRailway, github, project, service } from "railway/iac";

// Deploy settings for the website service. Railway does not read this file during a deploy:
// changes take effect only after `railway config plan` and `railway config apply`.
// The named partial covers the website only. The database, volume and photo bucket are not
// declared here, so applying this file cannot change or delete them.
export const partial = "diplomatic-magic";

export default defineRailway(() => {
  const website = service("diplomatic-magic", {
    source: github("combi17/premiumeast8", { branch: "main", checkSuites: false }),
    build: { buildCommand: "npm run build", buildEnvironment: "V3", builder: "RAILPACK" },
    start: "npm run start",
    healthcheck: "/api/health",
    healthcheckTimeout: 60,
    preDeploy: "npm run db:migrate",
    replicas: { "europe-west4-drams3a": 1 },
    domains: ["premium-east8.com"],
    cdn: { enabled: true },
  });

  return project("prolific-rebirth", {
    // Variables stay in the Railway dashboard. This file never reads or writes them.
    variables: { managed: false },
    resources: [website],
  });
});
