const googleMapsUrl = 'https://maps.app.goo.gl/bSP29MLsQRf9Ssn59';

export default function LocationMap() {
  return (
    <div className="location-map reveal card-reveal" style={{ '--reveal-index': 0 }}>
      <img
        className="location-map-image"
        src="/pdf-extracted/page-17/02-Im52.jpg"
        alt="Al Maha Diesel Trading LLC location map"
        loading="lazy"
      />
      <div className="location-map-footer">
        <span>Al Maha Diesel Trading LLC</span>
        <a href={googleMapsUrl} target="_blank" rel="noreferrer">
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
