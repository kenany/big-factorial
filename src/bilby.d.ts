declare module 'bilby' {
  // biome-ignore lint/style/noNamespace: needed to export types alongside `export =`.
  namespace bilby {
    interface Done<T> {
      isDone: true;
      result: T;
    }

    interface Cont<T> {
      isDone: false;
      thunk: () => Bounce<T>;
    }

    type Bounce<T> = Done<T> | Cont<T>;
  }

  const bilby: {
    done<T>(result: T): bilby.Done<T>;
    cont<T>(thunk: () => bilby.Bounce<T>): bilby.Cont<T>;
    trampoline<T>(bounce: bilby.Bounce<T>): T;
  };

  export = bilby;
}
