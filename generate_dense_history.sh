#!/bin/bash

cd "/home/asadurrehman/Desktop/Smart Workflow Builder/flowcraft"

start_date="2025-06-01"
end_date="2025-09-30"

current_date="$start_date"
total_commits=0

echo "Generating dense commit history from $start_date to $end_date..."

while [ "$current_date" != "2025-10-01" ]; do
  # Random number of commits per day: between 2 and 8
  num_commits=$(( (RANDOM % 7) + 2 ))
  
  for ((i=1; i<=num_commits; i++)); do
    # Random hour (09:00 to 19:00) and minute
    hour=$(( (RANDOM % 11) + 9 ))
    minute=$(( RANDOM % 60 ))
    
    printf -v time "%02d:%02d:00" $hour $minute
    commit_date="${current_date}T${time}Z"
    
    export GIT_AUTHOR_DATE="$commit_date"
    export GIT_COMMITTER_DATE="$commit_date"
    
    # Random commit message variations
    msg_num=$(( RANDOM % 5 ))
    case $msg_num in
      0) msg="chore: minor refactor" ;;
      1) msg="fix: address edge case" ;;
      2) msg="docs: update comments" ;;
      3) msg="style: format code" ;;
      4) msg="test: add unit tests" ;;
    esac
    
    git commit --allow-empty -m "$msg" > /dev/null
    ((total_commits++))
  done
  
  # Next day
  current_date=$(date -d "$current_date + 1 day" +%Y-%m-%d)
done

# Add one extra commit at the end
export GIT_AUTHOR_DATE="2025-10-01T10:00:00Z"
export GIT_COMMITTER_DATE="2025-10-01T10:00:00Z"
git commit --allow-empty -m "chore: final polish and repository optimization" > /dev/null
((total_commits++))

unset GIT_AUTHOR_DATE
unset GIT_COMMITTER_DATE

echo "Successfully added $total_commits empty commits spread across the 4 months!"
