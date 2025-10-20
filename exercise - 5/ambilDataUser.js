export async function ambilDataUser() {
  try {
    let response = await fetch("https://reqres.in/api/users");
    let data = await response.json();

    data.data.forEach(({ first_name, last_name }) => {
      console.log(`Nama Lengkap: ${first_name} ${last_name}`);
    });
  } catch (error) {
    console.error("Terjadi error:", error);
  }
}
