# Website source mirror

Every push to `AndrewZhou924/andrewzhou924.github.io` triggers **Sync website source**.
It copies all current branches and tags, including their complete Git history, to
the independent public repository `AndrewZhou924/website-source` and verifies that
the destination refs match. Commits retain their original SHA, author, and date.

Continue committing and pushing to the website repository as usual. Treat
`website-source` as the mirror; direct changes there can cause synchronization to
fail. The mirror has Actions disabled and does not publish a Pages site. The
workflow also checks the source repository name to prevent recursive runs.

## Configuration

- Source Actions secret: `WEBSITE_SOURCE_SSH_KEY`.
- Destination deploy key: `Website source automatic sync`, with write access only
  to `website-source`.
- GitHub's published SSH host key is pinned in the workflow.
- The workflow uses no personal access token and needs no `GITHUB_TOKEN` permissions.
- Existing Pages settings remain `main`, `/` (root), HTTPS enabled, no custom domain.

## Checking or retrying a sync

Open the website repository's **Actions → Sync website source** page. A successful
run verifies all branch and tag SHAs. Use **Run workflow** to retry manually; the
job always fetches the source's current state.

Updates are atomic and fast-forward only. The workflow never force-pushes or
deletes destination refs. A rewritten source branch, changed tag, direct mirror
commit, or removed source ref requires manual review; the run fails rather than
silently discarding history. Queued pushes are serialized and synchronize the
latest source state.

Pushes made by another workflow using `GITHUB_TOKEN` do not trigger new workflows.
If such an automated writer is introduced later, its synchronization must be
configured explicitly.
