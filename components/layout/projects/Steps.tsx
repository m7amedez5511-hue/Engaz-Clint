const Steps = () => {
  return (
    <ul className="steps steps-vertical lg:steps-horizontal w-full">
      <li className="step step-primary after:!text-white">مرحله تلقي العروض</li>
      <li className="step step-primary after:!text-white">مرحله التنفيذ</li>
      <li className="step">مرحله الاستلام</li>
    </ul>
  );
};

export default Steps;
