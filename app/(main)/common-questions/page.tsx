const CommonQuestionsPage = () => {
  return (
    <div className="container my-44">
      <h3>الأسئلة الشائعة</h3>
      <div className="border border-black my-6"></div>
      <div className="join join-vertical w-full">
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" defaultChecked />
          <div className="collapse-title text-xl font-medium">
            المشتري كيف يضمن انجاز استلام الخدمة؟
          </div>
          <div className="collapse-content">
            <p>
              نضمن في انجاز حقوق البائع والمشتري من خلال عملنا كوسيط بينهما، بعد
              أن تقوم بشراء الخدمة يبقى المبلغ معلقاً ولا يتم تحويله لرصيد
              البائع إلا بعد استلام الخدمة من طرفك بشكل كامل
            </p>
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title text-xl font-medium">
            هل أستطيع التواصل مع مقدم الخدمة قبل الشراء؟
          </div>
          <div className="collapse-content">
            <p>hello</p>
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title text-xl font-medium">
            كيف أعدل معلومات حسابي؟
          </div>
          <div className="collapse-content">
            <p>hello</p>
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title text-xl font-medium">
            كيف أدفع للبائع؟
          </div>
          <div className="collapse-content">
            <p>hello</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonQuestionsPage;
