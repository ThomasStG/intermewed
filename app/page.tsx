import Image from "next/image";

export default function HomePage() {
  return (
    <div className="flex flex-row gap-2">
      <Image
        src="https://raw.githubusercontent.com/ThomasStG/intermewed/main/images/GroupPhoto.jpg"
        alt="Intermewed group photo"
        height={0}
        width={0}
        style={{ width: "100%", height: "auto" }}
      />
    </div>
  );
}
