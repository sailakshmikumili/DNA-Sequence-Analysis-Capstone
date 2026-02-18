# README

This repo contains the content for the CIT595 Capstone project "Parallelism and Performance in DNA Sequence Analysis". 
It is divided into 2 high level sections:

```
/GUI -- the ui/web server component of the project
/CLI  -- the CLI tools implementing Smith-Waterman
```
<hr/>

## Installing Tooling
These tools are needed to build and run the project
- Backend/UI
    - NodeJS (https://nodejs.org/en/download/)
- Native Smith-Waterman CLI tools
    - Rust (https://www.rust-lang.org/tools/install)
    - CMake (https://cmake.org/download/)
- All
    - Git (https://git-scm.com/downloads)
<hr/>

## Building a dev environment
Follow these steps to set up a local development environment:

- create a folder on your system that you want to use as your project directory
- cd to your folder in a terminal and clone the repo via:
```
git clone https://github.com/shawnmuzick/CIT595_Capstone.git 
```
### Install Dependencies
- cd to the ./GUI/ directory and run this command to install the dependencies
```
npm install
```

### Build Scripts
Several scripts are defined in ./GUI/package.json to assist with running the project and other maintenance tasks.
These should be run from the ./GUI/ directory. They will reference other directories as needed.
```javascript
  "scripts": {
    // this script runs the project, assuming production
    "start": "node dist/index.js",

    // this script runs the jest testing framework
    "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js",

    // this script runs the project via nodemon, assuming development
    // it will also invoke the formatter and linter
    "dev": "npm run dev-lint && npm run dev-format && nodemon --exec ts-node src/index.ts",

    // these scripts will run biome for formatting/linting
    "dev-format": "npx @biomejs/biome format ./ --write",
    "dev-lint": "npx @biomejs/biome check --apply ./ && npx @biomejs/biome lint ./",

    // this script will prepare a production build of the GUI
    "build-GUI": "tsc",

    // these scripts will prepare build of the CLI implementations
	"build-CLI-rust": "cargo build --manifest-path ../CLI/02_Rust/Cargo.toml",
	"build-CLI-c": "rm -rf ../CLI/01_C/build && cmake -S ../CLI/01_C -B ../CLI/01_C/build && cmake --build ../CLI/01_C/build"
  },
```

<hr/>

## GUI Overview
The GUI/webserver for this project is a typical NodeJS based stack.
The componenets are:
- NodeJS: a javascript runtime for the server
- NPM: a package manager for NodeJS, used to install libraries below
- Nodemon: a file watcher/monitor to auto-restart the server on changes
- Express.js: a web server framework for NodeJS
- EJS: a templating engine for Express.js to render views
- Jest: a testing framework for NodeJS
- Biome: a linter/formatter for javascript

<hr/>

## CLI Overview

<hr/>

## Contributing
### Branching Strategy
We will use the following branching stragegy:
```
main  // the current stable build
|
- dev // the current  testing build
|	|
|	- feat-{UI}  // active UI work
|	- feat-{CLI} // active CLI work
```
The workflow is as follows:
- work on the respective component will be done in the relevant feature branch
- before comitting, please 'git pull' to ensure your local branch is up to date and minimize conflicts
- before comitting, please use the formatting and linting scripts defined in ./GUI/package.json to ensure code consistency
- when comitting, please use the message convention defined in "Commit Messages" below
- when some amount of work is done and ready for testing, submit a pull request from the feature branch into the dev branch
- we will periodically merge dev into main after passing tests

### Commit Messages
Please use conventional message prefixes:

```
feat		– new feature
fix			– bug fix
chore		– bump dependencies, update docs, etc
refactor	– refactoring code
test 		– create new tests or fix existing ones
revert 		– revert some previous commit
```
examples:
```
git commit -m "feat: built responsive GUI table component"
git commit -m "fix: fixed display bug on mobile"
git commit -m "chore: updt readme"
```
