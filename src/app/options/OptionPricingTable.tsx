interface OptionPricingTableProps {
  items: string[]; // raw "<option> - $<price>" strings from Contentful
}

export default function OptionPricingTable({ items }: OptionPricingTableProps) {
  if (!items || !items.length) return null;

  // Parse strings into structured data
  const parsedItems = items
    .map((item) => {
      const [option, price] = item.split(" - $");
      if (!option || !price) return null;
      const formattedPrice = Number(price).toLocaleString(); // <-- adds commas
      return { option, price: `$${formattedPrice}` };
    })
    .filter(Boolean) as { option: string; price: string }[];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-light-blue/30">
            <th className="text-left px-4 py-2 border-b border-gray-200">
              Option
            </th>
            <th className="text-left px-4 py-2 border-b border-gray-200">
              Price
            </th>
          </tr>
        </thead>
        <tbody>
          {parsedItems.map((item, idx) => (
            <tr
              key={idx}
              className={idx % 2 === 0 ? "bg-white/20" : "bg-white/50"}
            >
              <td className="px-4 py-2 border-b border-gray-200">
                {item.option}
              </td>
              <td className="px-4 py-2 border-b border-gray-200 font-medium">
                {item.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
