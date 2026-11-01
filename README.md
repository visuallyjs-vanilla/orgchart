# VisuallyJs Vanilla Orgchart

https://visuallyjs.com/demonstrations/orgchart

This is an org chart you can use as a base to build your own org charts. It contains examples of how to configure:

- a zoomable and pannable canvas
- the JSX used to render nodes
- the appearance and event bindings for edges
- a miniview component
- a controls component, providing a zoom to extents button
- an inspector
- how to zoom in on a specific vertex in the dataset

![Orgchart Screenshot](https://static.visuallyjs.com/img/app-card/orgchart-2400.png)

## Run locally

```sh
nvm use v22.13.1
npm install
npm run dev
```

Run `npm run build` to check and build the app. This standalone app uses `@visuallyjs/browser-ui`.
