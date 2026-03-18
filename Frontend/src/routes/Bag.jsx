import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";
import useBagItems from "../hooks/useBagItems";

const Bag = () => {
  const finalItems = useBagItems();

  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItems.map((item) => (
            <BagItem item={item} />
          ))}
        </div>
        <BagSummary />
      </div>
    </main>
  );
};

export default Bag;
