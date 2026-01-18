# ProductProject

An Angular application for managing and displaying product information, including detailed product views, reviews, and organized product panels. This project demonstrates component-based architecture and data modeling in Angular.

## Features

- **Product Display**: View products in organized panels
- **Product Details**: Detailed product information pages
- **Product Reviews**: Display and manage product reviews
- **Product Metadata**: Handle dimensions, specifications, and metadata
- **Home Products**: Landing page with featured products
- **Modular Components**: Well-structured component hierarchy

## Project Structure

- `src/app/components/details-page/`: Product details page component
- `src/app/components/home-products-component/`: Home page with product listings
- `src/app/components/pannel-products-component/`: Product panel components
- `src/app/components/product-details/`: Individual product detail components
- `src/app/models/`: Data models (Product, Review, Dimensions, Meta)
- `src/app/services/`: Product-related services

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
