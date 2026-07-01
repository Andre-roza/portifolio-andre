"use client";

import { useEffect, useState } from "react";
import type { GitHubUser, GitHubRepo } from "@/types";

const GITHUB_USERNAME = "Andre-roza";

export function useGitHub() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        setUser(userData);
        setRepos(
          reposData.filter((r) => !r.name.startsWith(".") && r.name !== GITHUB_USERNAME)
        );
      } catch {
        setError("Não foi possível carregar os dados do GitHub.");
      } finally {
        setLoading(false);
      }
    }

    fetchGitHub();
  }, []);

  const languageStats = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  return { user, repos, languageStats, loading, error };
}
