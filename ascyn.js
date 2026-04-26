async function fetchPosts() {
  const url = "https://jsonplaceholder.typicode.com/posts";
  console.log("Status: Sedang memuat data...");

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Gagal mengambil data! Status: ${response.status}`);
    }

    const posts = await response.json();
    const filteredPosts = posts.slice(0, 11).map((post) => ({
      title: post.title,
      body: post.body,
    }));

    console.log("Data Berhasil Diambil:");
    console.table(filteredPosts);
  } catch (error) {
    console.error("gagal mengambil data");
  } finally {
    console.log("Proses pengambilan data selesai.");
  }
}

fetchPosts();
