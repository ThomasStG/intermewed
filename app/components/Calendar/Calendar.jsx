export default function Calendar() {
  return (
    <div className="flex flex-1 justify-around">
      <iframe
        src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&showPrint=0&title&src=aW50ZXJtZXdlZEBnbWFpbC5jb20&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%23009688&color=%230b8043"
        title="Intermewed event calendar"
        style={{ border: 0, width: "100%", maxWidth: 1000, height: 600 }}
        scrolling="no"
      />
    </div>
  );
}
