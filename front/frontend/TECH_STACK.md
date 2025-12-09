# 🛠️ Technology Stack & Dependencies

## Framework & Core
- **Angular**: 20.3.14 - Latest stable version
- **TypeScript**: 5.9.3 - Type-safe language
- **Node.js**: 18+ (required)
- **npm**: 9+ (package manager)

## Angular Libraries
- `@angular/core` - Core framework
- `@angular/forms` - Reactive Forms & Form validation
- `@angular/router` - Client-side routing
- `@angular/common` - Common directives (*ngIf, *ngFor)
- `@angular/platform-browser` - Browser platform support

## Reactive Programming
- **RxJS**: 7.8.2 - Reactive extensions
  - BehaviorSubject (state management)
  - Observable (event streams)
  - Operators (takeUntil, etc.)

## Development Tools
- `@angular/cli` - Command line interface
- `@angular/build` - Build system
- `@angular/compiler` - TypeScript compiler

## Testing (Included)
- **Karma** - Test runner
- **Jasmine** - Testing framework
- **TypeScript Compiler** - Type checking

## Build Output
```
✓ Main bundle: 279.40 kB (70.87 kB gzipped)
✓ Polyfills: 34.59 kB (11.33 kB gzipped)
✓ Styles: 755 bytes (755 bytes gzipped)
✓ Total: 314.74 kB (82.96 kB gzipped)
```

## Features Implemented

### Angular Features Used
- ✅ Standalone Components (Bootstrap 20.x approach)
- ✅ Reactive Forms with FormBuilder
- ✅ Route Guards (Functional)
- ✅ Dependency Injection (Services)
- ✅ RxJS Observables & BehaviorSubjects
- ✅ Async operations (setTimeout simulations)
- ✅ Two-way binding with ngModel
- ✅ Structural directives (*ngIf, *ngFor)
- ✅ Component lifecycle (OnInit, OnDestroy)
- ✅ Template binding (interpolation, property binding, event binding)

### Design Patterns
- ✅ Service-based architecture
- ✅ Dependency Injection
- ✅ Observer Pattern (RxJS)
- ✅ Router Guards
- ✅ Singleton Pattern (Services with providedIn: 'root')
- ✅ Factory Pattern (Component creation)
- ✅ Repository Pattern (StorageService)

### Storage
- **Browser localStorage** - No backend required
- **JSON serialization** - Data persistence
- **Client-side CRUD** - Full data management

## Browser Support
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Development Server
```
ng serve
http://localhost:4200
```

## Production Build
```
npm run build
Output: dist/frontend/
```

## Performance Metrics
- Build time: ~3.5 seconds (development)
- Bundle size: 314.74 kB (uncompressed)
- Optimized gzip: 82.96 kB
- Production-ready optimization

## Security Features
- TypeScript type safety
- Template binding security
- XSS protection (Angular built-in)
- Input validation
- Form validation
- Route protection

## Code Quality
- Clean architecture
- Type-safe throughout
- Proper error handling
- Component isolation
- Service separation
- Observable management
- Resource cleanup

---

**Framework**: Angular 20.3
**Language**: TypeScript 5.9
**Target**: Modern Browsers
**Package Manager**: npm 9+
**Node Version**: 18+

The application is built using cutting-edge Angular technology with modern best practices.
