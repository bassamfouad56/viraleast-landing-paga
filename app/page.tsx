import Banner from "@/components/Banner";
import ProductShowCase from "@/components/ProductShowCase";
import TrustedBy from "@/components/TrustedBy";

export default function Home() {
  return (
    <div className="">
      <Banner />
      <TrustedBy />
      <ProductShowCase />
      <div className="py-[10%]"></div>
    </div>
  );
}
