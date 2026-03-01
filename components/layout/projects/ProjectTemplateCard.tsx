const ProjectTemplateCard = () => {
  return (
    <div className="card shadow-xl">
      <figure>
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.jpg"
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">تصميم واجهة مستخدم بفيجما!</h2>
        <p className="leading-7 mt-2">
          أنا بحاجة إلى مصمم واجهة مستخدم ذو خبرة لإنشاء تصميم واجهة مستخدم
          احترافية وجذابة لتطبيق أو موقع ويب. الهدف من المشروع هو تحسين تجربة
          المستخدم من خلال تصميم واجهة تفاعلية.
        </p>
      </div>
    </div>
  );
};

export default ProjectTemplateCard;
