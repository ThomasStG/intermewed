export default function Calendar() {
  return (
    <div className="flex flex-1 justify-around">
      <iframe
        src="https://calendar.google.com/calendar/embed?wkst=1&ctz=America%2FNew_York&showTitle=0&showPrint=0&showTz=0&src=aW50ZXJtZXdlZEBnbWFpbC5jb20&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%23009688&color=%230b8043&bgcolor=%23E0C9A6"
        title="Intermewed event calendar"
        style={{
          display: "block",
          border: 0,
          borderRadius: 12,
          width: "100%",
          maxWidth: 1000,
          height: 600,
          margin: "0 auto",
        }}
      />
    </div>
  );
}
