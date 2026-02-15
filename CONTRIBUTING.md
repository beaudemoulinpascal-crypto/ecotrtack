# Contributing to EcoTrack Dashboard

Thank you for considering contributing to EcoTrack! 🌍💚

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected vs actual behavior**
- **Screenshots** if applicable
- **Environment details** (OS, Node version, browser)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Rationale** for the enhancement
- **Mockups or examples** if applicable
- **Implementation approach** if you have ideas

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Follow the coding style** (use ESLint and Prettier)
3. **Add tests** if applicable
4. **Update documentation** if needed
5. **Ensure the build passes** (`npm run build`)
6. **Write clear commit messages**

#### Commit Message Format

```
<type>(<scope>): <subject>

<body>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding tests
- `chore`: Build process, dependencies, etc.

**Examples:**
```
feat(dashboard): add real-time wildfire alerts
fix(api): handle rate limiting errors gracefully
docs(readme): update API configuration section
```

### Development Workflow

1. **Setup your environment**
   ```bash
   git clone https://github.com/yourusername/ecotrack.git
   cd ecotrack
   npm install
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow TypeScript strict mode
   - Use existing component patterns
   - Add JSDoc comments for complex logic

4. **Test your changes**
   ```bash
   npm run dev        # Test in development
   npm run build      # Ensure production build works
   npm run lint       # Check code quality
   ```

5. **Commit and push**
   ```bash
   git add .
   git commit -m "feat(scope): description"
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Provide clear description of changes
   - Reference related issues
   - Add screenshots for UI changes

## Code Style Guidelines

### TypeScript
- Use strict mode (no `any` types unless absolutely necessary)
- Define explicit return types for functions
- Use interfaces over types when possible
- Export types from `types/` directory

### React
- Use functional components with hooks
- Prefer composition over complex prop drilling
- Use React Query for data fetching
- Keep components focused and small

### Styling
- Use Tailwind CSS utility classes
- Follow existing glassmorphism patterns
- Maintain dark mode compatibility
- Use CSS variables from `globals.css`

### File Organization
- One component per file
- Co-locate related files (components, hooks, utils)
- Use barrel exports (`index.ts`) for cleaner imports

## Project Priorities

### High Priority
- Performance optimizations
- Accessibility improvements
- Mobile responsiveness
- Error handling

### Medium Priority
- New data sources/APIs
- Additional chart types
- UI enhancements
- Documentation improvements

### Low Priority
- Code refactoring (without functional changes)
- Minor styling tweaks

## Adding New Features

### Adding a New API Integration

1. **Create types** in `types/api.types.ts`
2. **Add mock data** in `lib/mock-data/`
3. **Create API service** in `lib/api/`
4. **Create custom hook** in `hooks/`
5. **Create dashboard component** in `components/dashboard/`
6. **Update constants** if needed
7. **Update documentation**

### Adding a New Chart Type

1. **Create chart component** in `components/charts/`
2. **Define props interface** in `types/dashboard.types.ts`
3. **Style with Recharts** and dark mode colors
4. **Add usage examples** in dashboard components
5. **Document in README**

## Testing

Currently, the project uses TypeScript for type safety. We welcome contributions to add:

- Unit tests (Jest, Vitest)
- Integration tests
- E2E tests (Playwright, Cypress)

## Documentation

- Keep README.md up to date
- Update QUICKSTART.md for setup changes
- Add JSDoc comments for exported functions
- Include inline comments for complex logic

## Community

- Be respectful and constructive
- Help others in discussions
- Share your ideas and feedback
- Celebrate contributions! 🎉

## Questions?

Feel free to open a discussion on GitHub or reach out to the maintainers.

---

**Thank you for contributing to a more sustainable future! 🌱**
