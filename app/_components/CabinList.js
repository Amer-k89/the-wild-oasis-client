import { unstable_noStore as noStore } from "next/cache";

import { getCabins } from "@/app/_lib/data-service";

import CabinCard from "@/app/_components/CabinCard";

async function CabinList({ filter }) {
  noStore();

  const cabins = await getCabins();

  if (!cabins.length) return null;

  let displaedCabins;
  switch (filter) {
    case "small":
      displaedCabins = cabins.filter((cabin) => cabin.maxCapacity <= 3);
      break;
    case "medium":
      displaedCabins = cabins.filter(
        (cabin) => cabin.maxCapacity > 3 && cabin.maxCapacity < 8,
      );
      break;
    case "large":
      displaedCabins = cabins.filter((cabin) => cabin.maxCapacity >= 8);
      break;
    default:
      displaedCabins = cabins;
      break;
  }

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {displaedCabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
