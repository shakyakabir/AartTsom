import Link from "next/link";
import Button from "../ui/Button";
import Text from "../ui/Text";

const Navbar = () => {
  const headerList = [
    { name: "Home", link: "/" },
    { name: "Classes", link: "classes" },
    { name: "Workshops", link: "workshop" },
    { name: "Student Gallery", link: "gallery" },
    { name: "Exhibitions", link: "#" },
    { name: "Mentor", link: "#" },
  ];
  return (
    <div className="flex items-center justify-between ps-20 pe-20 pt-4 pb-4 bg-background">
      <div className="flex gap-2">
        <p className=" rounded-4xl bg-orange text-white ps-2 pt-1 w-8 h-8">a</p>
        <Text
          className="text-primary font-bold text-2xl"
          color="primary"
          weight="normal"
          size="heading"
        >
          Aart Tsom
        </Text>
      </div>

      <div className="flex gap-6 items-center space-x-4 bg-secondaryBackground p-3 rounded-4xl">
        {headerList.map((item, index) => (
          <div key={index} className="mx-2 gap-2 inline-block">
            <Text
              color="secondary"
              className="cursor-pointer"
              weight="normal"
              size="small"
            >
              <Link href={item.link}>{item.name}</Link>
            </Text>
          </div>
        ))}
      </div>

      <div>
        <Button variant="primary">Class Book</Button>
      </div>
    </div>
  );
};
export default Navbar;
