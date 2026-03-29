class Observer<Config extends Record<string, unknown>> {
  listeners: Partial<{
    [key in keyof Config]: Array<(arg: Config[key]) => void>;
  }> = {};

  emit<E extends keyof Config>(event: E, value: Config[E]) {
    const listeners = this.listeners[event] || [];
    for (const listener of listeners) {
      listener(value);
    }
  }

  subscribe<E extends keyof Config>(
    event: E,
    callback: (arg: Config[E]) => void,
  ) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }

    this.listeners[event]?.push(callback);

    return () => {
      const prevListeners = this.listeners[event] || [];
      const updatedListeners = prevListeners.filter((cb) => cb != callback);
      this.listeners[event] = updatedListeners;
    };
  }
}

const observer = new Observer<{
  new: string;
  update: number;
}>();

observer.subscribe("new", (value) => {
  console.log(`Recieved value ${value} for new subscrption`);
});

observer.subscribe("update", (value) => {
  console.log(`Recieved value ${value} for update subscrption`);
});

observer.emit("new", "StringValue");
observer.emit("update", 1);
