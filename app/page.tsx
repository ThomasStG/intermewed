import Home from "../components/Home/Home";

export default function HomePage() {
  return (
    <div className="flex flex-row gap-2">
      <img
        src="https://raw.githubusercontent.com/ThomasStG/intermewed/main/images/GroupPhoto.jpg"
        alt="Intermewed group photo"
        width={800}
        style={{ maxWidth: "100%", height: "auto" }}
      />
    </div>
  );
}
