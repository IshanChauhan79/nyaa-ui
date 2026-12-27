export const parseTorrent = (item) => {
  const read = (tag) => item.getElementsByTagName(tag)[0].textContent;

  return {
    id: read("guid"),
    title: read("title"),
    pageUrl: read("guid"),
    torrentUrl: read("link"),
    publishedAt: read("pubDate"),
    seeders: read("nyaa:seeders"),
    leechers: read("nyaa:leechers"),
    downloads: read("nyaa:downloads"),
    infoHash: read("nyaa:infoHash"),
    categoryId: read("nyaa:categoryId"),
    category: read("nyaa:category"),
    size: read("nyaa:size"),
    isTrusted: read("nyaa:trusted") === "Yes",
  };
};
