# git-practice
for learning git with team

# Git & GitHub Team Practice Project

## Team Task Manager

A beginner-friendly collaborative web development project designed for a team of four members to learn and practise Git and GitHub.

The main objective is to understand how developers work together on a shared project using branches, commits, Pull Requests, code reviews, and merge conflict resolution.

## GitHub Repository

https://github.com/ronaldo-779/git-practice.git

## Project Overview

Team Task Manager is a simple web application that allows users to:

- Create new tasks.
- View all available tasks.
- Edit and delete tasks.
- Assign tasks to team members.
- Track task progress.
- View pending and completed tasks.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- Browser Local Storage (initial version)

## Team Structure

| Member | Responsibility | Branch Name |
|---|---|---|
| Member 1 (Team Lead) | Project Setup & Dashboard | `feature/dashboard` |
| Member 2 | Add & View Tasks | `feature/add-view-tasks` |
| Member 3 | Edit & Delete Tasks | `feature/edit-delete-tasks` |
| Member 4 | Team Members & Task Assignment | `feature/team-members` |

### Member 1 – Project Setup & Dashboard
- Create the project structure.
- Develop the main dashboard.
- Create shared CSS styles.
- Review Pull Requests.
- Coordinate project integration.

### Member 2 – Add & View Tasks
- Create the Add Task form.
- Implement task creation.
- Display the task list.
- Validate user inputs.

### Member 3 – Edit & Delete Tasks
- Implement task editing.
- Implement task deletion.
- Update task information.
- Handle task status changes.

### Member 4 – Team Members & Assignment
- Create the Team Members section.
- Display team member details.
- Assign tasks to team members.
- Display assigned tasks.

## Project Folder Structure

```text
team-task-manager/
│
├── index.html
├── README.md
│
├── css/
│   ├── style.css
│   └── dashboard.css
│
├── js/
│   ├── main.js
│   ├── tasks.js
│   ├── task-operations.js
│   └── members.js
│
└── pages/
    ├── dashboard.html
    ├── tasks.html
    └── members.html
```

## Getting Started

### 1. Install Git

Download Git:

https://git-scm.com/downloads

Check installation:

```bash
git --version
```

### 2. Clone the Repository

```bash
git clone https://github.com/ronaldo-779/git-practice.git
```

Navigate into the project:

```bash
cd git-practice
```

### 3. Create Your Own Feature Branch

Example for Member 1:

```bash
git switch -c feature/dashboard
```

Other members should use their assigned branch names.

### 4. Make Changes

Develop your assigned feature and save your files.

Check the changes:

```bash
git status
```

### 5. Stage and Commit Changes

```bash
git add .
git commit -m "feat: create dashboard UI"
```

Use meaningful commit messages.

### 6. Push Your Branch

```bash
git push -u origin feature/dashboard
```

Replace the branch name with your own.

### 7. Create a Pull Request

1. Open the GitHub repository.
2. Navigate to Pull Requests.
3. Select New Pull Request.
4. Choose `main` as the base branch.
5. Select your feature branch.
6. Add a description of your changes.
7. Create the Pull Request.

### 8. Code Review and Merge

The team lead or assigned reviewer should:

- Review the submitted code.
- Check the changes.
- Suggest corrections if required.
- Approve the Pull Request.
- Merge the branch into `main`.

### 9. Update Your Local Repository

After merging, everyone should update their local main branch:

```bash
git switch main
git pull origin main
```

Create a new branch before starting another feature.

## Important Git Commands

| Command | Description |
|---|---|
| `git init` | Initialize a repository |
| `git clone URL` | Clone a repository |
| `git status` | Check file changes |
| `git add .` | Stage changes |
| `git commit -m "message"` | Commit changes |
| `git push` | Push changes |
| `git pull` | Pull remote changes |
| `git branch` | List branches |
| `git switch main` | Switch branches |
| `git switch -c name` | Create a new branch |
| `git merge branch-name` | Merge branches |
| `git log --oneline` | View commit history |
| `git stash` | Temporarily save changes |

## Seven-Day Practice Plan

| Day | Activity |
|---|---|
| Day 1 | Repository creation and cloning |
| Day 2 | Branch creation and switching |
| Day 3 | Feature development and commits |
| Day 4 | Push changes and create Pull Requests |
| Day 5 | Code review and feedback |
| Day 6 | Merge conflict practice |
| Day 7 | Final integration and testing |

## Practical Team Challenges

Every member must complete the following:

- [ ] Clone the shared repository.
- [ ] Create an individual feature branch.
- [ ] Make at least two meaningful commits.
- [ ] Push changes to GitHub.
- [ ] Create at least one Pull Request.
- [ ] Review another member's Pull Request.
- [ ] Participate in resolving a merge conflict.
- [ ] Pull the final integrated code.

## Team Collaboration Rules

1. Never push directly to the `main` branch.
2. Always create a separate feature branch.
3. Write meaningful commit messages.
4. Pull the latest main branch before starting new work.
5. Create a Pull Request for every feature.
6. Review code before merging.
7. Communicate before modifying shared files.
8. Never overwrite another member's work without discussion.

## Merge Conflict Practice

A merge conflict occurs when Git cannot automatically combine changes from different branches.

As a team exercise:

1. Create a practice file.
2. Ask two members to modify the same line on separate branches.
3. Merge the first branch.
4. Merge the second branch and observe the conflict.
5. Resolve the conflict manually.
6. Commit and push the resolved changes.

## Final Learning Objectives

After completing this project, every team member should understand:

- Git fundamentals.
- GitHub repository management.
- Branching strategies.
- Commit management.
- Pull Requests.
- Code reviews.
- Merge conflict resolution.
- Team-based development workflow.

## Project Completion Criteria

The project is considered complete when all four members can independently perform the complete Git workflow:

**Clone → Branch → Code → Add → Commit → Push → Pull Request → Review → Merge → Pull**

---

**Happy Coding!**

*Learn Git by working together.*
