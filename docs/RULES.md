# SchoolReso Development Rules

Follow these rules for every task:

1. Read `docs/PRD.md` first.
2. Build only one feature at a time.
3. Show a short plan and wait for my approval.
4. Do not add anything outside the PRD without asking.
5. Test the feature, including wrong inputs, and show the results.
6. Never commit `.env` files or print secret keys.
7. Explain the changed files in simple words. I am learning.
8. Make a Git commit, then stop.

## Coding Rules

1. Before creating UI, check `components/` and reuse what exists.
2. Make shared components such as `Button`, `Input`, `Card`, `Modal`, `Table`, and `FormField` when we first need them. Change them using props.
3. Put repeated API calls in `services/` and repeated logic in `hooks/`.
4. Do not over-abstract. If a component needs too many props or conditions, split it into simpler ones.
5. Write simple, beginner-friendly code with clear names and small files. Avoid clever one-liners and unnecessary libraries.
6. Comment only to explain why something is done.
7. After each feature, explain the data flow (`screen -> API -> database -> screen`) and give 3 interview questions about it.
