// @ts-nocheck
import { createBrowserHistory, History } from 'C:/Users/sytha/OneDrive/Documents/THLTW2026-B24DCCC252-TH4/THLTW2026-B24DCCC252-TH4/node_modules/@umijs/runtime';

let options = {
  "basename": "/"
};
if ((<any>window).routerBase) {
  options.basename = (<any>window).routerBase;
}

// remove initial history because of ssr
let history: History = process.env.__IS_SERVER ? null : createBrowserHistory(options);
export const createHistory = (hotReload = false) => {
  if (!hotReload) {
    history = createBrowserHistory(options);
  }

  return history;
};

export { history };
