export default function MapView({ lat, lng }) {
  return (
    <iframe
      width="300"
      height="200"
      src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
    />
  );
}