# COMP.SE.200 Software Testing - Part 2

This repository contains my Part 2 CI assignment for the Software Testing course (COMP.SE.200). In this project, I wrote unit tests for JavaScript utility functions, measured code coverage, and set up GitHub Actions for continuous integration.

## Tools and Dependencies

- *Node.js* (v20)
- *Jest* (for unit testing and code coverage reports)
- *GitHub Actions* (for automated testing in CI)

## Tested Functions

Unit tests are written for the following utility functions:

- baseInRange
- baseSum
- chunk
- createRound
- toNumber
- defaultTo
- isEmpty
- compact
- difference
- drop
- first
- last

## Continuous Integration

The .github/workflows/ci.yml workflow runs Jest tests automatically when changes are pushed or a pull request is made to main.