// Menampilkan bintang, misal jumlah=4 -> ★★★★☆
function StarRating({ jumlah }) {
  return (
    <span aria-label={`${jumlah} dari 5 bintang`} className="text-amber-500">
      {"★".repeat(jumlah)}
      <span className="text-plum/30">{"★".repeat(5 - jumlah)}</span>
    </span>
  );
}

export default StarRating;
