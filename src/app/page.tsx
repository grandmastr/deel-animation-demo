import DeelTabs from "@/app/components/DeelTabs/DeelTabs";
import ImprovedTabs from "@/app/components/ImprovedTabs/ImprovedTabs";

export default function Home() {
  return (
    <div className="grid place-items-center min-h-screen p-8 sm:p-20 bg-[#fef0d8]">
      <div className={"flex flex-col gap-20 [&_h2]:text-black font-bold text-xl"}>
        <div className={"flex flex-col gap-2"}>
          <h2>Replication of Deel&apos;s current implementation</h2>
          <DeelTabs />
        </div>
        <div className={"flex flex-col gap-2"}>
          <h2>Improvement on Deel&apos;s implementation</h2>
          <ImprovedTabs />
        </div>
      </div>
    </div>
  );
}
