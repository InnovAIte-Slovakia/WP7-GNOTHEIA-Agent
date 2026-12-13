#!/bin/bash

files="$(git diff --name-only --cached --diff-filter=d | grep -E '^(projects).*\.ts$')"
if [[ $files ]];then
  npx eslint $files
fi

# not using --type-check, because it requires defining project, which would cause (slow) linting all files in project (and its also deprecated)
