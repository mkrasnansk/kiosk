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
