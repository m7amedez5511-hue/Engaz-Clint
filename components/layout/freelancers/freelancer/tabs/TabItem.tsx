type TabItemProps = {
  title: string;
  tab: boolean;
  handleClick: () => void;
};

const TabItem = ({ title, tab, handleClick }: TabItemProps) => {
  return (
    <input
      type="radio"
      name="tab"
      className="tab focus:!outline-0 checked:bg-primary checked:text-white flex-shrink-0 rounded-t-md transition-all duration-300"
      aria-label={title}
      defaultChecked={tab}
      onChange={handleClick}
    />
  );
};

export default TabItem;
