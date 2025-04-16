export const fetcher = async (urls) => {
  //moznost pouzit array of urls
  try {
    const f = (url) =>
      fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }).then((r) => r.json());
    if (Array.isArray(urls)) {
      return Promise.all(urls.map((url) => f(url)));
    }

    const res = await fetch(urls, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
    console.error(error);
  }
};

export const cn = (...args) => {
  return args
    .flatMap((arg) => {
      if (typeof arg === "string") {
        return arg.split(" ");
      } else if (typeof arg === "object" && arg !== null) {
        return Object.keys(arg).filter((key) => arg[key]);
      }
      return [];
    })
    .join(" ");
};
