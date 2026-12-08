# Unit VI: Version Control and Deployment

## 1. Version Control and Git

**Version control** is a system that records every change made to a project, so that you can see what changed, who changed it, go back to an older version, and let many people work on the same project.

Without version control, projects end up with files like `final.html`, `final2.html`, `final_REAL.html`. With Git, one folder keeps the complete history.

**Git** is the most widely used version control tool. It runs on your own computer. **GitHub** is a website that stores Git projects online and helps people collaborate. Git and GitHub are not the same thing.

**One-time setup**

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --list          # check the settings
```

**The three areas of Git**

```
Working directory  --git add-->  Staging area  --git commit-->  Repository (history)
 (your files)                  (ready to save)                  (saved snapshots)
```

| Area | Meaning |
|---|---|
| Working directory | The files you are editing right now |
| Staging area | A waiting area where you choose what goes into the next commit |
| Repository | The saved history of commits |

A **commit** is a saved snapshot of the project with a message, an author, a time, and a unique ID (hash).

---

## 2. Repository Initialization

```bash
mkdir my-project
cd my-project
git init
```

`git init` creates a hidden `.git` folder, which holds the whole history. The folder is now a Git repository.

To copy an existing project from GitHub instead:

```bash
git clone https://github.com/username/repo-name.git
```

---

## 3. Staging and Committing

**Basic cycle**

```bash
git status                       # see which files are new, changed, or staged
git add index.html               # stage one file
git add .                        # stage all changes in the folder
git commit -m "Add homepage"     # save the staged changes
```

**Example session**

```bash
echo "<h1>Hello</h1>" > index.html
git status          # index.html is "untracked"
git add index.html
git status          # index.html is "Changes to be committed"
git commit -m "Add homepage"
git status          # "nothing to commit, working tree clean"
```

**File states**

| State | Meaning |
|---|---|
| Untracked | New file that Git does not know yet |
| Modified | Tracked file that has changed |
| Staged | Marked to go into the next commit |
| Committed | Saved in the history |

**Viewing history and changes**

```bash
git log                    # full history
git log --oneline          # one line per commit
git log --oneline --graph --all   # history with branches drawn
git diff                   # changes not yet staged
git diff --staged          # changes that are staged
git show <commit-id>       # details of one commit
```

**Writing good commit messages**: short, in the present tense, saying what the commit does ("Add contact form", "Fix navbar alignment"). Commit small, related changes together, not the whole project at once.

**.gitignore**: a file listing things Git should not track, such as `node_modules/`, `.env`, and system files.

```
node_modules/
.env
.DS_Store
```

---

## 4. Branching

A **branch** is a separate line of work. It lets you build a feature or try an idea without touching the working version. The default branch is usually called `main`.

```
main:     A---B---C
                   \
feature:            D---E
```

**Commands**

```bash
git branch                    # list branches (* marks the current one)
git branch feature-navbar     # create a branch
git switch feature-navbar     # move to that branch
git switch -c feature-footer  # create and move in one step
git branch -d feature-navbar  # delete a merged branch
```

`git checkout <branch>` does the same as `git switch <branch>` and is still widely used.

**Example workflow**

```bash
git switch -c feature-navbar
# edit files
git add .
git commit -m "Add navigation bar"
git switch main           # the navbar changes disappear from the folder; they are safe in the branch
git switch feature-navbar # they return
```

Switching branches changes the files in the working directory to match that branch. Commit or stash changes before switching.

---

## 5. Merging

Merging brings the work of one branch into another. First move to the branch that should *receive* the changes, then merge.

```bash
git switch main
git merge feature-navbar
```

**Fast-forward merge**: if `main` has no new commits since the branch was created, Git simply moves `main` forward. No new commit is made.

```
Before:  main: A---B        feature: A---B---C---D
After:   main: A---B---C---D
```

**Three-way merge**: if both branches have new commits, Git creates a new merge commit that joins them.

```
        C---D  feature
       /     \
A---B---E-----M  main (M = merge commit)
```

### Merge conflicts

A conflict happens when two branches change the **same lines** of the same file. Git cannot choose, so it stops and asks you to decide.

```
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

Git marks the file like this:

```
<<<<<<< HEAD
<h1>Welcome to My Site</h1>
=======
<h1>Hello, Visitor</h1>
>>>>>>> feature-heading
```

| Marker | Meaning |
|---|---|
| `<<<<<<< HEAD` to `=======` | Your current branch's version |
| `=======` to `>>>>>>> feature-heading` | The incoming branch's version |

**Steps to resolve**
1. Open the file and decide what the final text should be (keep one, the other, or a mix).
2. Delete the three marker lines (`<<<<<<<`, `=======`, `>>>>>>>`).
3. Stage the file and commit.

```bash
git add index.html
git commit -m "Merge feature-heading and resolve conflict"
```

To cancel a merge that went wrong: `git merge --abort`.

### Tags

A tag gives a permanent, readable name to one commit, usually used for versions.

```bash
git tag v1.0                          # lightweight tag
git tag -a v1.0 -m "First release"    # annotated tag (recommended)
git tag                               # list tags
git push origin v1.0                  # send the tag to GitHub
```

---

## 6. Rebase Basics

`git rebase` is another way to bring changes from one branch into another. Instead of creating a merge commit, it **replays** your commits on top of the other branch, giving a straight line of history.

```
Before:  main:    A---B---E
                   \
         feature:   C---D

After `git switch feature` then `git rebase main`:

         main:    A---B---E
                           \
         feature:           C'---D'
```

```bash
git switch feature
git rebase main
```

The commits `C'` and `D'` are new copies with new IDs.

| | Merge | Rebase |
|---|---|---|
| History | Keeps the real history with a merge commit | Makes history a straight line |
| Existing commits | Unchanged | Rewritten (new IDs) |
| Conflicts | Resolved once | May need resolving for each replayed commit |

**Golden rule**: never rebase commits that have already been pushed and shared with others, because rewriting history breaks their copies. Use rebase only on your own local branches.

If a conflict appears during a rebase: fix the file, `git add` it, then `git rebase --continue`. To cancel: `git rebase --abort`.

---

## 7. Undoing Changes

Choose the command based on *where* the change is.

| Situation | Command |
|---|---|
| Discard edits in a file (not staged) | `git restore file.txt` |
| Unstage a file (keep the edits) | `git restore --staged file.txt` |
| Fix the last commit message or add a forgotten file | `git commit --amend` |
| Undo commits locally, move history back | `git reset` |
| Undo a commit safely by adding a new opposite commit | `git revert` |
| Temporarily put away unfinished work | `git stash` |

### git reset

`git reset <commit>` moves the current branch back to an earlier commit. The three modes decide what happens to the staging area and the files.

```bash
git reset --soft HEAD~1
git reset --mixed HEAD~1     # default
git reset --hard HEAD~1
```

`HEAD` is the current commit, and `HEAD~1` is one commit before it.

| Mode | Commit history | Staging area | Working directory (files) |
|---|---|---|---|
| `--soft` | Moved back | Keeps the changes staged | Unchanged |
| `--mixed` | Moved back | Cleared | Unchanged (changes kept as unstaged) |
| `--hard` | Moved back | Cleared | **Changes deleted** |

**Example**: the last commit was a mistake.
- To fix the commit message or add a file and commit again: `git reset --soft HEAD~1`.
- To redo the work from scratch, keeping the files: `git reset --mixed HEAD~1`.
- To throw the work away completely: `git reset --hard HEAD~1` (cannot easily be undone).

### git revert

`git revert <commit>` makes a **new** commit that cancels the effect of an earlier commit. The history stays intact.

```bash
git revert a1b2c3d
```

| | reset | revert |
|---|---|---|
| History | Removes commits (rewrites) | Adds a new commit |
| Safe for pushed commits | No | Yes |
| Use when | Fixing local, unpushed work | Undoing something already shared |

### git stash

Stash saves your uncommitted changes on a shelf and gives a clean folder, for example when you must switch branches in the middle of work.

```bash
git stash                  # save and clean
git stash list             # see saved stashes
git stash pop              # bring back the latest stash and remove it from the list
git stash apply            # bring it back but keep it in the list
git stash drop             # delete a stash
```

### Finding lost commits

`git reflog` lists every place `HEAD` has been, so a commit lost by a reset can often be found and restored with `git reset --hard <id>`.

---

## 8. Collaboration with GitHub

**Remote repository**: a copy of the project hosted online (GitHub). The usual name of the main remote is `origin`.

**Connecting a local project to GitHub**
1. Create an empty repository on GitHub.
2. Run:

```bash
git remote add origin https://github.com/username/my-project.git
git branch -M main
git push -u origin main
```

`-u` links the local `main` to `origin/main`, so later `git push` and `git pull` need no extra words.

**Everyday commands**

| Command | Purpose |
|---|---|
| `git clone <url>` | Copy a remote project to your computer |
| `git remote -v` | Show the remote addresses |
| `git push` | Send your commits to GitHub |
| `git fetch` | Download new commits but do not change your files |
| `git pull` | Download and merge new commits (fetch plus merge) |

**Authentication**: GitHub does not accept account passwords for Git commands. Use a personal access token (as the password over HTTPS) or an SSH key.

**If a push is rejected**: the remote has commits you do not have. Run `git pull`, resolve any conflict, then push again.

**Typical team workflow**

```
1. git pull                          (get the latest main)
2. git switch -c feature-contact     (new branch for the task)
3. edit, git add, git commit         (work in small commits)
4. git push -u origin feature-contact
5. open a Pull Request on GitHub
6. teammates review, then merge it into main
7. git switch main, git pull         (get the merged result), delete the branch
```

**Fork**: your own copy of someone else's GitHub repository, used to contribute to projects where you do not have write access.

---

## 9. Pull Requests

A **pull request (PR)** is a request to merge the changes of one branch into another (usually `main`). It is the place where the team reviews the changes before they are accepted.

**Creating a pull request**
1. Push your feature branch: `git push -u origin feature-contact`.
2. On GitHub, click "Compare and pull request".
3. Write a clear title and a short description of what changed and why.
4. Choose the base branch (`main`) and the compare branch (`feature-contact`), then create the PR.

**Review process**
- Reviewers read the changed lines, add comments, and approve or request changes.
- Further commits pushed to the same branch appear in the same PR automatically.
- When approved, the PR is merged with the "Merge pull request" button.

**Merge options on GitHub**

| Option | Result |
|---|---|
| Create a merge commit | Keeps all commits and adds a merge commit |
| Squash and merge | Combines all the PR's commits into one commit |
| Rebase and merge | Replays the commits onto `main` in a straight line |

**Conflicts in a PR**: GitHub shows "This branch has conflicts". Update your branch with the latest `main` (`git pull origin main` while on your branch), resolve the conflicts, commit, and push.

---

## 10. Deployment

**Deployment** means putting a website on a server connected to the internet, so anyone can open it with a URL. Websites made only with HTML, CSS, and JavaScript are called **static sites**; they need no backend and are easy to host for free.

**Before deploying, check**
- The entry file is named `index.html` and is in the root folder.
- All file paths are relative (for example `css/style.css`, not `C:\Users\...`).
- File names match exactly, including capital letters (hosting servers are case-sensitive).

### GitHub Pages

Free hosting for static sites, directly from a GitHub repository.

1. Push the project to a GitHub repository.
2. Go to the repository: **Settings**, then **Pages**.
3. Under "Build and deployment", set the source to **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then **Save**.
5. After a minute or two, the site is live at:

```
https://username.github.io/repository-name/
```

**Updating the site**: push a new commit to `main`; GitHub Pages rebuilds automatically.

```bash
git add .
git commit -m "Update contact page"
git push
```

**A repository named `username.github.io`** is published at `https://username.github.io/` (without the repository name in the URL).

**Common problems**

| Problem | Likely cause |
|---|---|
| 404 error | No `index.html` in the root, or Pages not enabled |
| CSS or images missing | Wrong or absolute paths, or wrong letter case in file names |
| Old version still showing | Browser cache (hard refresh with `Ctrl + Shift + R`) or the build has not finished |

### Netlify (modern hosting platform)

Netlify hosts static sites and can also connect to GitHub for automatic deployment.

**Method 1: Drag and drop**
1. Log in to Netlify.
2. Open **Sites** and drag the project folder into the deploy area.
3. The site goes live at a URL like `https://random-name.netlify.app`.

**Method 2: Connect to GitHub (recommended)**
1. Choose **Add new site**, then **Import an existing project**.
2. Connect GitHub and select the repository.
3. For a plain HTML/CSS/JS project, leave the build command empty and set the publish directory to the folder holding `index.html` (usually the root).
4. Click **Deploy**.

After this, every `git push` to the connected branch redeploys the site automatically (continuous deployment).

**Other modern hosting platforms**: Vercel, Cloudflare Pages, and Render work in a similar way: connect the GitHub repository, choose the folder, and deploy.

**Comparison**

| Feature | GitHub Pages | Netlify |
|---|---|---|
| Cost | Free for public repositories | Free plan available |
| Setup | Settings, then Pages | Connect repository or drag and drop |
| Auto-redeploy on push | Yes | Yes |
| Preview for each pull request | No | Yes (deploy previews) |
| URL | `username.github.io/repo` | `name.netlify.app` (can be renamed) |

**Verifying a deployment** (Experiment 10): change a visible line of text, commit and push, wait for the build, then reload the live URL and confirm that the change appears on both platforms.

---

## Summary of Unit VI

- Version control records the history of a project; Git works on your computer and GitHub hosts repositories online.
- Files move through three areas: working directory, staging area (`git add`), and repository (`git commit`). `git init` creates a repository, and `git status`, `git log`, and `git diff` show its state.
- Branches (`git branch`, `git switch -c`) allow separate lines of work; `git merge` joins them, using a fast-forward or a three-way merge. Conflicts are resolved by editing the marked lines, staging, and committing. Tags (`git tag -a`) name versions.
- Rebase replays commits onto another branch to give a straight history; never rebase commits that have been shared.
- Undo changes with `git restore` (files), `git commit --amend` (last commit), `git reset --soft/--mixed/--hard` (move history back, with different effects on staging and files), `git revert` (safe undo by a new commit), and `git stash` (shelve unfinished work).
- GitHub collaboration uses a remote (`origin`) with `push`, `pull`, `fetch`, and `clone`; the team workflow is branch, commit, push, pull request, review, and merge.
- A pull request is a reviewed request to merge one branch into another, merged as a merge commit, squash, or rebase.
- Static sites are deployed free with GitHub Pages (Settings, Pages, branch `main`) and with Netlify (drag and drop or connect the repository); both redeploy automatically when a new commit is pushed.
