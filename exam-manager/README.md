# ExamManager

An Angular application for managing exams, invigilators, rooms, and supervision schedules. This system provides role-based interfaces for administrators, teachers, and public users to interact with exam-related data.

## Features

- **Exam Management**: Create, edit, and manage exam schedules
- **Invigilator Management**: Assign and manage exam invigilators
- **Room Management**: Manage examination rooms and their capacities
- **Supervision Tracking**: Track and organize exam supervision
- **Role-Based Access**: Separate interfaces for admin, teacher (enseignant), and public users
- **Modular Architecture**: Well-organized code structure with models and services

## Project Structure

- `src/app/components/admin/`: Admin-specific components
- `src/app/components/enseignant/`: Teacher-specific components
- `src/app/components/publique/`: Public user components
- `src/app/models/`: Data models (Exam, Invigilator, Room, Supervision)
- `src/app/services/`: Business logic services

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
