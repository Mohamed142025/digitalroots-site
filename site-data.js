window.siteData = {
  brand: "Digital Roots Solutions",
  homeJourneys: [
    {
      title: ["Customer to cash", "من العميل إلى التحصيل"],
      intro: ["Keep prospect follow-up, selling documents and finance records connected across the customer journey.", "اربط متابعة العميل المحتمل ومستندات البيع والسجلات المالية عبر دورة العميل."],
      flow: [["Qualify demand", "Prepare a quotation", "Deliver and invoice", "Review collection"], ["تأهيل الفرصة", "إعداد عرض سعر", "التسليم والفوترة", "مراجعة التحصيل"]],
      modules: ["crm", "selling", "accounting"]
    },
    {
      title: ["Procurement to stock", "من الشراء إلى المخزون"],
      intro: ["Trace purchasing commitments through receipt and supplier bills, with stock visibility for the team.", "تتبّع التزامات الشراء حتى الاستلام وفواتير المورد، مع وضوح حركة المخزون للفريق."],
      flow: [["Raise a buying need", "Issue a purchase order", "Receive items", "Review supplier bills"], ["تحديد احتياج الشراء", "إصدار أمر شراء", "استلام الأصناف", "مراجعة فواتير المورد"]],
      modules: ["buying", "stock", "accounting"]
    },
    {
      title: ["Plan to production", "من التخطيط إلى الإنتاج"],
      intro: ["Connect production planning and work orders with recorded material use and finished output.", "اربط تخطيط الإنتاج وأوامر التشغيل بتسجيل استهلاك المواد والناتج النهائي."],
      flow: [["Plan production", "Prepare materials", "Run the work order", "Record output"], ["تخطيط الإنتاج", "تجهيز المواد", "تنفيذ أمر التشغيل", "تسجيل الناتج"]],
      modules: ["manufacturing", "stock", "quality"]
    },
    {
      title: ["People operations", "عمليات الموظفين"],
      intro: ["Organize employee records and, where Frappe HR is installed and configured, leave, attendance and payroll workflows.", "نظّم سجلات الموظفين، ومع تثبيت Frappe HR وإعداده، تابع مسارات الإجازات والحضور والرواتب."],
      flow: [["Maintain employee records", "Submit leave requests", "Process attendance", "Review payroll records"], ["إدارة سجلات الموظفين", "تقديم طلبات الإجازة", "معالجة الحضور", "مراجعة سجلات الرواتب"]],
      modules: ["hrms"]
    }
  ],
  modules: [
    {
      slug: "accounting", title: ["Accounting", "المحاسبة"], icon: "◈",
      intro: ["Bring invoices, payments, taxes and ledgers into a traceable financial process, with operational transactions feeding the books.", "اربط الفواتير والمدفوعات والضرائب ودفتر الأستاذ في دورة مالية قابلة للتتبع، مع ترحيل أثر المعاملات التشغيلية إلى الحسابات."],
      problem: ["Teams often reconcile sales, purchasing and bank activity across disconnected files. Accounting gives finance one place to review posted transactions, outstanding balances and period activity.", "تضطر فرق العمل أحيانًا إلى مطابقة المبيعات والمشتريات والبنوك عبر ملفات منفصلة. تمنح المحاسبة فريق المالية مساحة واحدة لمراجعة القيود والأرصدة المستحقة وحركة الفترات."],
      features: [
        [["General ledger and accounts", "Use company-specific accounts and dimensions to classify transactions and review balances."], ["دفتر الأستاذ والحسابات", "صنّف المعاملات عبر دليل الحسابات وأبعادها، ثم راجع الأرصدة حسب الشركة." ]],
        [["Invoices, payments and reconciliation", "Record receivables and payables, allocate payments and reconcile bank statements."], ["الفواتير والمدفوعات والمطابقة", "سجّل المستحقات والمدفوعات ووزّعها على الفواتير وطابق كشوف البنك." ]],
        [["Tax, budgets and period close", "Configure tax accounts and budget controls, then review reports before closing a period."], ["الضرائب والموازنات والإقفال", "اضبط حسابات الضرائب والرقابة على الموازنة، وراجع التقارير قبل إقفال الفترة." ]]
      ],
      flow: [["Sales invoice", "Customer payment", "Bank reconciliation", "Ledger & reports"], ["فاتورة مبيعات", "تحصيل العميل", "مطابقة البنك", "الأستاذ والتقارير"]],
      example: ["A distributor posts an invoice from a delivery, receives two instalments, and matches the bank entries before reviewing receivables by customer.", "يرحّل موزّع فاتورة مرتبطة بالتسليم، ثم يسجّل دفعتين ويطابق حركة البنك قبل مراجعة مستحقات كل عميل."],
      industries: [["Distribution", "Professional services", "Retail"], ["التوزيع", "الخدمات المهنية", "التجزئة"]],
      connections: [["Selling", "Buying", "Stock", "Assets"], ["المبيعات", "المشتريات", "المخزون", "الأصول"]],
      metrics: [["Receivables ageing", "Payables ageing", "Cash and bank balances"], ["أعمار الذمم المدينة", "أعمار الذمم الدائنة", "أرصدة النقدية والبنوك"]],
      delivery: ["Core: accounting transactions, ledgers and reports. Configuration: company, chart of accounts, fiscal year, taxes and permissions. Custom work: country-specific or management reporting not covered by the installed release.", "الأساس: المعاملات والدفاتر والتقارير المحاسبية. الإعداد: الشركة ودليل الحسابات والسنة المالية والضرائب والصلاحيات. التطوير: التقارير الخاصة أو المتطلبات المحلية غير المتاحة في الإصدار المركّب."],
      faq: [[["Does it replace our chart of accounts?", "The chart is configured for your company and migration plan; it should be mapped and approved before opening balances are loaded."], ["هل يستبدل دليل الحسابات الحالي؟", "يُضبط الدليل بما يناسب الشركة وخطة الترحيل، ويجب اعتماده وربطه قبل تحميل الأرصدة الافتتاحية."]], [["Are tax rules ready for every country?", "Tax treatment depends on jurisdiction, installed version and configuration. Validate it with your finance and tax advisers."], ["هل الضرائب جاهزة لكل دولة؟", "تعتمد المعالجة الضريبية على الدولة والإصدار والإعدادات، ويجب التحقق منها مع فريق المالية والمستشار الضريبي."]]]
    },
    {
      slug: "crm", title: ["CRM", "إدارة علاقات العملاء"], icon: "◎",
      intro: ["Give the sales team a shared view of leads, opportunities and customer follow-up, then hand qualified demand into selling.", "وفّر لفريق المبيعات رؤية مشتركة للعملاء المحتملين والفرص والمتابعة، ثم انقل الفرص المؤهلة إلى دورة البيع."],
      problem: ["Leads can be missed when contact history lives in personal inboxes. A shared CRM record makes ownership, next actions and qualification visible to the team.", "قد تضيع فرص البيع حين يبقى سجل التواصل في البريد الشخصي. يوضح سجل CRM المشترك المسؤول والخطوة التالية ومدى تأهيل الفرصة."],
      features: [[["Lead and opportunity tracking", "Capture a prospect and move it through a pipeline with an owner and next action."], ["متابعة العملاء المحتملين والفرص", "سجّل العميل المحتمل وحرّكه عبر مسار واضح مع تحديد المسؤول والخطوة القادمة."]], [["Activities and communication history", "Keep calls, meetings, notes and follow-up activity with the customer record."], ["الأنشطة وسجل التواصل", "احتفظ بالمكالمات والاجتماعات والملاحظات والمتابعات ضمن سجل العميل."]], [["Qualification and sales hand-off", "Convert a qualified prospect into a customer and continue with a quotation or sales process."], ["التأهيل والتسليم للمبيعات", "حوّل العميل المؤهل إلى سجل عميل وتابع بإعداد عرض سعر أو بدء دورة البيع."]]],
      flow: [["Lead", "Qualification", "Opportunity", "Quotation"], ["عميل محتمل", "تأهيل", "فرصة بيع", "عرض سعر"]],
      example: ["A B2B team logs an inbound enquiry, assigns a salesperson, records a discovery call, and prepares a quotation when the requirements are clear.", "يسجّل فريق شركات استفسارًا واردًا، ويعيّن مسؤول متابعة، ويوثق مكالمة الاستكشاف، ثم يجهز عرض سعر بعد اتضاح المتطلبات."],
      industries: [["B2B services", "Wholesale", "Technology"], ["خدمات الشركات", "تجارة الجملة", "التقنية"]],
      connections: [["Selling", "Projects", "Support"], ["المبيعات", "المشاريع", "الدعم"]],
      metrics: [["Open opportunities", "Lead conversion", "Follow-up workload"], ["الفرص المفتوحة", "تحويل العملاء المحتملين", "عبء المتابعة"]],
      delivery: ["Core: CRM records and sales activities. Configuration: stages, teams, assignment and notification rules. Custom work: integrations, automation or pipeline analytics beyond the configured features.", "الأساس: سجلات CRM وأنشطة المبيعات. الإعداد: المراحل والفرق والتوزيع والتنبيهات. التطوير: التكاملات أو الأتمتة أو تحليلات المسار خارج الإعداد القياسي."],
      faq: [[["Can CRM create a sales order by itself?", "The standard process links qualified customer demand to selling documents; the precise hand-off depends on your setup and permissions."], ["هل ينشئ CRM أمر بيع تلقائيًا؟", "تربط الدورة القياسية الطلب المؤهل بمستندات البيع، ويعتمد التسليم الفعلي على الإعداد والصلاحيات."]], [["Are campaigns included?", "Confirm campaign capabilities against the installed ERPNext release and any additional marketing tools before planning."], ["هل الحملات التسويقية مشمولة؟", "تحقق من إمكانات الحملات في إصدار ERPNext المثبت ومن الحاجة إلى أدوات تسويق إضافية."]]]
    },
    {
      slug: "selling", title: ["Selling", "المبيعات"], icon: "↗",
      intro: ["Coordinate quotations, orders, delivery and invoicing from an agreed customer request to a recorded sale.", "نظّم عروض الأسعار والطلبات والتسليم والفوترة من طلب العميل المعتمد حتى تسجيل عملية البيع."],
      problem: ["When sales and warehouse teams work from separate order lists, promised dates and fulfilled quantities drift. Connected documents keep the order status visible.", "عندما يعمل فريق المبيعات والمخزن بقوائم منفصلة، تختلف مواعيد التسليم والكميات المنفذة. تربط المستندات حالة الطلب بين الفرق."],
      features: [[["Quotation and pricing", "Prepare a customer quotation using approved items, prices and terms."], ["عرض السعر والتسعير", "أنشئ عرضًا للعميل باستخدام الأصناف والأسعار والشروط المعتمدة."]], [["Sales order and fulfilment", "Confirm the order and coordinate delivery or service fulfilment."], ["أمر البيع والتنفيذ", "اعتمد الطلب ونسّق تسليم البضائع أو تنفيذ الخدمة."]], [["Invoice and collection", "Create the sales invoice and follow its outstanding balance and payment."], ["الفاتورة والتحصيل", "أنشئ فاتورة المبيعات وتابع الرصيد المستحق والتحصيل."]]],
      flow: [["Quotation", "Sales order", "Delivery / service", "Sales invoice"], ["عرض سعر", "أمر بيع", "تسليم / خدمة", "فاتورة مبيعات"]],
      example: ["A maintenance supplier prices a service contract, confirms a customer order, records the completed visit, and issues an invoice for finance to collect.", "يسعّر مورّد صيانة عقد خدمة، ويعتمد طلب العميل، ويوثق الزيارة المنفذة، ثم يصدر فاتورة يتابعها فريق المالية."],
      industries: [["Wholesale", "Manufacturing", "Business services"], ["الجملة", "التصنيع", "خدمات الأعمال"]],
      connections: [["CRM", "Stock", "Accounting", "Projects"], ["CRM", "المخزون", "المحاسبة", "المشاريع"]],
      metrics: [["Order fulfilment", "Sales outstanding", "Quotation conversion"], ["تنفيذ الطلبات", "مستحقات المبيعات", "تحويل عروض الأسعار"]],
      delivery: ["Core: selling documents and linked transaction flows. Configuration: price lists, taxes, terms, workflows and print formats. Custom work: unique sales rules or external channel integration.", "الأساس: مستندات البيع ودورات المعاملات المرتبطة. الإعداد: قوائم الأسعار والضرائب والشروط وسير العمل وتنسيقات الطباعة. التطوير: قواعد بيع خاصة أو تكامل قناة خارجية."],
      faq: [[["Does a sales order reserve stock?", "Reservation and fulfilment behavior depends on the installed version and inventory settings; confirm it during process design."], ["هل يحجز أمر البيع المخزون؟", "يعتمد الحجز والتنفيذ على الإصدار وإعدادات المخزون؛ تحقّق من السلوك أثناء تصميم الدورة."]], [["Can we sell services as well as goods?", "Selling supports business processes for goods and services; billing and delivery steps are configured to match the service model."], ["هل يمكن بيع الخدمات إلى جانب المنتجات؟", "تدعم دورة البيع البضائع والخدمات، وتُضبط خطوات الفوترة والتنفيذ بما يناسب نموذج الخدمة."]]]
    },
    {
      slug: "buying", title: ["Buying", "المشتريات"], icon: "⇩",
      intro: ["Turn a material or service requirement into an approved supplier order, a recorded receipt and a payable invoice.", "حوّل احتياج المواد أو الخدمات إلى طلب مورد معتمد واستلام موثق وفاتورة مستحقة."],
      problem: ["Untracked purchasing makes it hard to explain who approved a commitment, what was received and whether the supplier invoice matches it.", "يصعب تبرير الالتزامات عند غياب تتبع المشتريات: من اعتمد الطلب؟ ماذا استُلم؟ وهل تطابق فاتورة المورد المستندات؟"],
      features: [[["Material request and supplier enquiry", "Record a demand and request supplier pricing when your purchasing policy requires it."], ["طلب المواد واستفسار المورد", "وثّق الاحتياج واطلب عروض الموردين عندما تتطلب سياسة الشراء ذلك."]], [["Purchase order approval", "Create an order with supplier, items, quantities and terms, then route it through configured controls."], ["اعتماد أمر الشراء", "أنشئ أمرًا يتضمن المورد والأصناف والكميات والشروط ومرّره عبر الرقابة المعتمدة."]], [["Receipt and purchase invoice", "Record received goods or services and match the supplier bill for finance review."], ["الاستلام وفاتورة الشراء", "سجّل البضائع أو الخدمات المستلمة وطابق فاتورة المورد لمراجعة المالية."]]],
      flow: [["Request", "Supplier quote", "Purchase order", "Receipt & bill"], ["طلب احتياج", "عرض مورد", "أمر شراء", "استلام وفاتورة"]],
      example: ["A food distributor raises a reorder request, compares supplier offers, approves a purchase order, receives the shipment and checks the bill before payment.", "ينشئ موزّع أغذية طلب إعادة توريد، ويقارن عروض الموردين، ويعتمد أمر الشراء، ثم يستلم الشحنة ويراجع الفاتورة قبل السداد."],
      industries: [["Distribution", "Food and beverage", "Manufacturing"], ["التوزيع", "الأغذية والمشروبات", "التصنيع"]],
      connections: [["Stock", "Accounting", "Quality", "Manufacturing"], ["المخزون", "المحاسبة", "الجودة", "التصنيع"]],
      metrics: [["Open purchase orders", "Supplier delivery", "Purchase price variance"], ["أوامر الشراء المفتوحة", "التزام المورد بالتسليم", "انحراف سعر الشراء"]],
      delivery: ["Core: supplier and purchasing transactions. Configuration: approval thresholds, supplier records, taxes and buying rules. Custom work: supplier portals, sourcing workflows or external procurement integrations.", "الأساس: معاملات الموردين والشراء. الإعداد: حدود الاعتماد وسجلات الموردين والضرائب وقواعد الشراء. التطوير: بوابات الموردين أو التوريد أو تكامل مشتريات خارجي."],
      faq: [[["Can purchases require multiple approvers?", "Approval chains can be configured using supported workflow and permission features; the exact design depends on roles and version."], ["هل تحتاج المشتريات إلى أكثر من معتمد؟", "يمكن ضبط مسارات الاعتماد عبر ميزات سير العمل والصلاحيات المتاحة، وفق الأدوار والإصدار."]], [["Can supplier bills be checked against receipts?", "A linked purchase flow can support document checks; define whether quantities, prices or tolerances require review."], ["هل يمكن مطابقة الفواتير مع الاستلام؟", "يمكن لدورة الشراء المترابطة دعم مراجعة المستندات؛ حدّد مراجعة الكميات والأسعار وحدود الاختلاف."]]]
    },
    {
      slug: "stock", title: ["Stock", "المخزون"], icon: "▦",
      intro: ["Track item balances and stock movements across warehouses so commercial and operations teams can act on a shared record.", "تابع أرصدة الأصناف وحركات المخزون بين المستودعات كي تعمل الفرق التجارية والتشغيلية على سجل موحّد."],
      problem: ["Late or inconsistent stock updates lead to avoidable shortages, excess purchasing and uncertainty about where an item is located.", "تؤدي تحديثات المخزون المتأخرة أو المتضاربة إلى نفاد غير متوقع وشراء زائد وعدم وضوح مكان الصنف."],
      features: [[["Items and warehouses", "Organize stock items and locations, including units and item attributes."], ["الأصناف والمستودعات", "نظّم أصناف المخزون ومواقعه ووحدات القياس وخصائص الصنف."]], [["Receipts, issues and transfers", "Record the movement that changes quantity at a warehouse or between locations."], ["الاستلام والصرف والتحويل", "سجّل الحركة التي تغيّر الكمية في المستودع أو بين المواقع."]], [["Batches, serials and valuation", "Use traceability and valuation features where item policy and configuration require them."], ["التشغيلات والأرقام التسلسلية والتقييم", "فعّل التتبع والتقييم عندما تتطلب سياسة الصنف والإعدادات ذلك."]]],
      flow: [["Purchase receipt", "Warehouse balance", "Pick / transfer", "Delivery note"], ["استلام شراء", "رصيد المستودع", "تجهيز / تحويل", "إذن تسليم"]],
      example: ["A spare-parts team receives a supplier delivery into the central warehouse, transfers fast-moving items to a branch and picks parts against a service order.", "يستلم فريق قطع الغيار توريدًا في المخزن الرئيسي، وينقل الأصناف السريعة إلى فرع، ثم يجهز القطع لطلب صيانة."],
      industries: [["Wholesale", "Retail", "Field service"], ["الجملة", "التجزئة", "الخدمات الميدانية"]],
      connections: [["Buying", "Selling", "Manufacturing", "Accounting"], ["المشتريات", "المبيعات", "التصنيع", "المحاسبة"]],
      metrics: [["Stock ageing", "Reorder status", "Valuation by warehouse"], ["أعمار المخزون", "حالة إعادة الطلب", "التقييم حسب المستودع"]],
      delivery: ["Core: item and warehouse transactions, stock ledgers and reports. Configuration: warehouses, valuation method, units, reorder rules and permissions. Custom work: barcode flows or integrations not in the installed release.", "الأساس: معاملات الأصناف والمستودعات ودفاتر وتقارير المخزون. الإعداد: المستودعات وطريقة التقييم والوحدات وحدود إعادة الطلب والصلاحيات. التطوير: مسح الباركود أو تكاملات غير متاحة في الإصدار المركّب."],
      faq: [[["Can stock be tracked by batch or serial number?", "ERPNext provides batch and serial tracking options; use depends on item setup and the version in service."], ["هل يمكن تتبع الصنف بالتشغيلة أو الرقم التسلسلي؟", "تتوافر خيارات تتبع التشغيلات والأرقام التسلسلية، ويعتمد استخدامها على إعداد الصنف والإصدار."]], [["Do we need to count every item daily?", "Stock reconciliation frequency is an operating-policy decision; ERPNext records the approved adjustments and their accounting impact."], ["هل يجب جرد كل صنف يوميًا؟", "تحدد سياسة التشغيل دورية الجرد؛ ويسجل النظام التسويات المعتمدة وأثرها المحاسبي."]]]
    },
    {
      slug: "manufacturing", title: ["Manufacturing", "التصنيع"], icon: "⚙",
      intro: ["Plan production from a defined bill of materials, release work orders and record output and material consumption.", "خطط الإنتاج انطلاقًا من قائمة مواد معتمدة، وأصدر أوامر التشغيل وسجّل الناتج واستهلاك المواد."],
      problem: ["Without a consistent production record, planners cannot see what is waiting, which materials are short or how actual consumption compares with the plan.", "من دون سجل إنتاج موحّد، يصعب على المخطط معرفة ما ينتظر التنفيذ أو نقص المواد أو مقارنة الاستهلاك الفعلي بالخطة."],
      features: [[["Bill of Materials", "Define the components and operations used to plan a finished item."], ["قائمة المواد", "حدّد المكونات والعمليات المستخدمة في تخطيط المنتج النهائي."]], [["Work order and material planning", "Schedule a production job and make its material requirement visible to purchasing and stores."], ["أمر التشغيل وتخطيط المواد", "جدول أمر الإنتاج وأظهر احتياجات مواده للمشتريات والمخازن."]], [["Job cards and stock updates", "Record supported operation progress and production movements for costing and traceability."], ["بطاقات العمل وحركة المخزون", "سجّل تقدم العمليات وحركات الإنتاج المتاحة لدعم التكلفة والتتبع."]]],
      flow: [["Demand", "BOM & planning", "Work order", "Production & receipt"], ["طلب إنتاج", "قائمة المواد والتخطيط", "أمر تشغيل", "إنتاج واستلام"]],
      example: ["A furniture maker plans a batch from confirmed sales demand, checks timber availability, issues a work order, records production and compares material use.", "يخطط مصنع أثاث دفعة بناءً على طلبات مؤكدة، ويتحقق من توافر الخشب، ويصدر أمر تشغيل، ثم يسجل الإنتاج ويقارن استهلاك المواد."],
      industries: [["Discrete manufacturing", "Food production", "Assembly"], ["التصنيع التجميعي", "إنتاج الأغذية", "التجميع"]],
      connections: [["Stock", "Buying", "Quality", "Accounting"], ["المخزون", "المشتريات", "الجودة", "المحاسبة"]],
      metrics: [["Work-order progress", "Material variance", "Production output"], ["تقدم أوامر التشغيل", "انحراف استهلاك المواد", "ناتج الإنتاج"]],
      delivery: ["Core: BOM and production transactions. Configuration: operation routing, workstations, costing and production settings. Custom work: complex capacity planning, shop-floor integrations or special scheduling.", "الأساس: قوائم المواد ومعاملات الإنتاج. الإعداد: العمليات ومحطات العمل والتكلفة وإعدادات الإنتاج. التطوير: تخطيط الطاقة المعقد أو تكامل أرض المصنع أو الجدولة الخاصة."],
      faq: [[["Does the module optimize every production schedule?", "Production planning depth depends on the installed application and setup; advanced scheduling requirements need a fit-gap review."], ["هل يحسّن النظام كل جدول إنتاج تلقائيًا؟", "يعتمد عمق التخطيط على التطبيق والإعداد؛ وتتطلب الجدولة المتقدمة تحليلًا للفجوة والملاءمة."]], [["Can production use subcontractors?", "Subcontracting workflows can be configured where supported; confirm the exact steps against the installed version."], ["هل يدعم التصنيع لدى الغير؟", "يمكن ضبط دورات التصنيع لدى الغير حيثما كانت مدعومة؛ تحقّق من الخطوات وفق الإصدار المثبت."]]]
    },
    {
      slug: "projects", title: ["Projects", "المشاريع"], icon: "⌑",
      intro: ["Connect project work, tasks, time and costs so delivery teams and managers can review execution in context.", "اربط أنشطة المشروع ومهامه ووقته وتكاليفه ليتمكن فريق التنفيذ والإدارة من مراجعة التقدم في سياقه."],
      problem: ["Project updates scattered across conversations make it difficult to see ownership, overdue work and the effort already spent.", "تشتت تحديثات المشروع بين المحادثات يصعّب معرفة المسؤول والمهام المتأخرة والجهد المنفق."],
      features: [[["Project and task structure", "Organize deliverables into assigned, dated tasks with status and dependencies where configured."], ["هيكل المشروع والمهام", "نظّم التسليمات في مهام محددة المسؤول والموعد والحالة، مع التبعيات عند إعدادها."]], [["Timesheets and costs", "Capture employee time against project work and review related cost records."], ["ساعات العمل والتكاليف", "سجّل وقت الموظفين على أعمال المشروع وراجع سجلات التكلفة المرتبطة."]], [["Billing and progress review", "Connect eligible project activity to sales or accounting processes and monitor delivery."], ["الفوترة ومراجعة التقدم", "اربط أنشطة المشروع المؤهلة بدورات المبيعات أو المحاسبة وتابع التنفيذ."]]],
      flow: [["Project brief", "Tasks & owners", "Time & costs", "Progress review"], ["ملخص المشروع", "مهام ومسؤولون", "وقت وتكلفة", "مراجعة التقدم"]],
      example: ["An implementation lead creates a customer project, assigns data migration and training tasks, captures consultant timesheets and reviews delivery effort.", "ينشئ مسؤول التنفيذ مشروع العميل، ويوزع مهام ترحيل البيانات والتدريب، ويسجل ساعات الاستشاريين، ثم يراجع جهد التسليم."],
      industries: [["Consulting", "Construction services", "IT implementation"], ["الاستشارات", "خدمات الإنشاء", "تنفيذ التقنية"]],
      connections: [["CRM", "Selling", "HRMS", "Accounting"], ["CRM", "المبيعات", "HRMS", "المحاسبة"]],
      metrics: [["Overdue tasks", "Effort by project", "Project profitability"], ["المهام المتأخرة", "الجهد حسب المشروع", "ربحية المشروع"]],
      delivery: ["Core: project, task and time records. Configuration: project templates, roles, billable rules and reports. Custom work: portfolio management or a specialist planning tool integration.", "الأساس: سجلات المشاريع والمهام والوقت. الإعداد: قوالب المشاريع والأدوار وقواعد الفوترة والتقارير. التطوير: إدارة المحافظ أو تكامل أدوات تخطيط متخصصة."],
      faq: [[["Can task dependencies be enforced?", "Available planning behavior varies by version and configuration; verify dependency and scheduling needs in a technical workshop."], ["هل يمكن فرض تبعيات المهام؟", "تختلف إمكانات التخطيط حسب الإصدار والإعداد؛ تحقّق من التبعيات والجدولة في ورشة فنية."]], [["Can we bill by hours?", "Timesheets can support project costing and billing flows where configured; commercial policy determines rates and approval."], ["هل يمكن الفوترة حسب الساعات؟", "يمكن لسجلات الوقت دعم تكلفة المشروع وفوترته بعد الإعداد؛ وتحدد السياسة التجارية الأسعار والاعتماد."]]]
    },
    {
      slug: "hrms", title: ["HRMS", "الموارد البشرية"], icon: "♧",
      intro: ["Manage employee records and connected HR processes in Frappe HR, a separate application that works alongside ERPNext.", "أدر ملفات الموظفين وعمليات الموارد البشرية المترابطة عبر Frappe HR، وهو تطبيق مستقل يعمل إلى جانب ERPNext."],
      problem: ["HR records, attendance and payroll can become fragmented between spreadsheets and disconnected tools. HRMS provides structured records, configured approvals and connected payroll workflows.", "قد تتوزع سجلات الموارد البشرية والحضور والرواتب بين جداول وأدوات منفصلة. يوفر HRMS سجلات منظمة واعتمادات مضبوطة ودورات رواتب مترابطة."],
      features: [[["Employee lifecycle and requests", "Maintain employee records and supported requests such as leave applications, expense claims and advances; configure who reviews each request."], ["ملف الموظف والطلبات", "أدر بيانات الموظف والطلبات المدعومة مثل الإجازات والمصروفات والسلف، واضبط جهات المراجعة."]], [["Attendance and shifts", "Record attendance using the configured process, review attendance exceptions and assign shifts where the installed release supports them."], ["الحضور والورديات", "سجّل الحضور وفق الدورة المعتمدة، وراجع الاستثناءات، ووزّع الورديات وفق ما يدعمه الإصدار المثبت."]], [["Payroll and employee self-service", "Configure salary structures and payroll, then let employees access supported records such as salary slips through the enabled HR interface."], ["الرواتب والخدمة الذاتية", "اضبط هياكل الأجور والرواتب، وأتح للموظف الاطلاع على السجلات المدعومة مثل قسائم الراتب عبر واجهة HR المفعّلة."]]],
      flow: [["Employee request", "Manager review", "HR validation", "Attendance / payroll"], ["طلب الموظف", "مراجعة المدير", "اعتماد الموارد البشرية", "الحضور / الرواتب"]],
      example: ["An employee submits a leave request from the employee app on their phone; their manager reviews and approves it from the phone too, HR checks the balance, and the approved absence flows into attendance and payroll review before salary slips are processed.", "يقدّم الموظف طلب إجازة من تطبيق الموظف على هاتفه، فيراجعه مديره ويعتمده من هاتفه أيضًا، وتتحقق الموارد البشرية من الرصيد، ثم ينعكس الغياب المعتمد على الحضور ومراجعة الرواتب قبل إصدار قسائم الراتب."],
      industries: [["Multi-site businesses", "Professional services", "Retail and shift teams"], ["الشركات متعددة المواقع", "الخدمات المهنية", "التجزئة وفرق الورديات"]],
      connections: [["Accounting", "Projects", "Employee self-service"], ["المحاسبة", "المشاريع", "الخدمة الذاتية للموظف"]],
      metrics: [["Leave balance and utilisation", "Attendance exceptions", "Payroll review status"], ["رصيد الإجازات واستخدامها", "استثناءات الحضور", "حالة مراجعة الرواتب"]],
      delivery: ["Included: Frappe HR for employee records, leave, attendance, shifts and payroll, plus the employee mobile app for clock-in/out, the attendance calendar, requests (leave, permission, overtime, expenses, advances, shift and attendance corrections) and manager approvals. Configured for you: leave policies, shifts, salary structures, roles and approval paths. Each employee sees only their own records, supervisors see their team, and management sees everything.", "المتضمَّن: Frappe HR لملفات الموظفين والإجازات والحضور والورديات والرواتب، مع تطبيق الموظف على الهاتف لتسجيل الحضور والانصراف وتقويم الحضور والطلبات (إجازة، إذن، عمل إضافي، مصروفات، سلفة، وردية، تعديل حضور) واعتمادات المديرين. نضبط لك: سياسات الإجازات والورديات وهياكل الأجور والأدوار ومسارات الاعتماد. كل موظف يرى سجلاته فقط، والمشرف يرى فريقه، والإدارة ترى الكل."],
      faq: [[["Are overtime and permission requests included?", "Yes. The employee app includes leave, permission, overtime, expense, advance, shift and attendance-correction requests. We set who approves each type and how approved requests feed attendance and payroll according to your company policy."], ["هل طلبات الإذن والعمل الإضافي متاحة؟", "نعم. تطبيق الموظف يشمل طلبات الإجازة والإذن والعمل الإضافي والمصروفات والسلفة والوردية وتعديل الحضور. ونضبط جهة اعتماد كل نوع وطريقة انعكاس الطلبات المعتمدة على الحضور والرواتب حسب سياسة شركتك."]], [["Is there a mobile app for employees?", "Yes. Employees open the app from their phone's home screen to clock in and out, view their attendance, submit requests and follow their status; managers approve from their phones. It needs an internet connection."], ["هل يوجد تطبيق موبايل للموظفين؟", "نعم. يفتح الموظف التطبيق من الشاشة الرئيسية لهاتفه ليسجّل حضوره وانصرافه، ويتابع حضوره، ويقدّم طلباته ويتابع حالتها، ويعتمد المدير الطلبات من هاتفه. يحتاج التطبيق إلى اتصال بالإنترنت."]], [["Are approvals and audit history available?", "Approval paths and notifications depend on the configured workflow and installed release. Validate document history and audit logging for the exact request type; do not assume custom forms are covered."], ["هل تتوفر الاعتمادات وسجل التدقيق؟", "تعتمد مسارات الاعتماد والتنبيهات على سير العمل والإصدار. تحقّق من سجل المستندات والتدقيق لنوع الطلب المحدد، ولا تفترض تغطية النماذج المخصصة."]]]
    },
    {
      slug: "pos", title: ["Point of Sale", "نقطة البيع"], icon: "▣",
      intro: ["Support counter sales with a focused transaction flow tied to item availability, customer records and accounting.", "ادعم البيع المباشر عبر دورة معاملات واضحة ومرتبطة بتوافر الأصناف وسجلات العملاء والحسابات."],
      problem: ["Retail teams need to capture a sale quickly without losing track of the inventory and financial records that must be updated after checkout.", "تحتاج فرق التجزئة إلى تسجيل البيع بسرعة دون فقدان أثره على المخزون والقيود المالية بعد إتمام الدفع."],
      features: [[["POS profile and checkout", "Configure a point-of-sale profile with the relevant company, warehouse and payment options."], ["ملف نقطة البيع وإتمام العملية", "اضبط ملف نقطة البيع بالشركة والمستودع ووسائل الدفع المناسبة."]], [["Customer and item selection", "Identify the customer and items, apply configured prices and record the transaction."], ["اختيار العميل والصنف", "حدّد العميل والأصناف وطبّق الأسعار المضبوطة وسجّل المعاملة."]], [["Settlement and review", "Review sales and payment entries according to the accounting setup and operating process."], ["التسوية والمراجعة", "راجع المبيعات والمدفوعات وفق إعداد المحاسبة وإجراءات التشغيل."]]],
      flow: [["Select items", "POS invoice", "Payment", "Stock & accounting"], ["اختيار الأصناف", "فاتورة نقطة البيع", "الدفع", "المخزون والحسابات"]],
      example: ["A branch cashier scans a customer's items, records a cash and card split using configured payment modes, and closes the transaction for end-of-day reconciliation.", "يمسح أمين صندوق الفرع أصناف العميل، ويسجل الدفع النقدي والبطاقة وفق الوسائل المضبوطة، ثم يغلق المعاملة لمطابقة نهاية اليوم."],
      industries: [["Retail", "Showrooms", "Food service"], ["التجزئة", "المعارض", "الخدمات الغذائية"]],
      connections: [["Stock", "Selling", "Accounting"], ["المخزون", "المبيعات", "المحاسبة"]],
      metrics: [["Sales by branch", "Payment reconciliation", "Item movement"], ["المبيعات حسب الفرع", "مطابقة المدفوعات", "حركة الأصناف"]],
      delivery: ["Core: POS transactions in ERPNext. Configuration: profiles, warehouses, payment modes, taxes and receipt formats. Custom work: payment terminal, fiscal device or offline requirements not supported by the installed setup.", "الأساس: معاملات نقطة البيع في ERPNext. الإعداد: الملفات والمستودعات ووسائل الدفع والضرائب والإيصالات. التطوير: أجهزة الدفع أو الفوترة المحلية أو متطلبات عدم الاتصال غير المدعومة بالإعداد المثبت."],
      faq: [[["Will POS continue working if internet is down?", "Offline behavior depends on the installed POS implementation and release. It must be tested explicitly; this page does not promise offline operation."], ["هل تستمر نقطة البيع عند انقطاع الإنترنت؟", "يعتمد العمل دون اتصال على نسخة نقطة البيع والإصدار المثبت، ويجب اختباره صراحةً؛ لا نعد به هنا."]], [["Can we connect a payment terminal?", "Terminal integration depends on the device, provider and available connector; assess it before selecting hardware."], ["هل يمكن ربط جهاز دفع؟", "يعتمد الربط على الجهاز ومزود الخدمة والموصل المتاح؛ قيّمه قبل اختيار المعدات."]]]
    },
    {
      slug: "assets", title: ["Assets", "الأصول"], icon: "▤",
      intro: ["Maintain an accountable lifecycle record for company assets, from purchase and assignment through depreciation and retirement.", "احتفظ بسجل دورة حياة الأصول الثابتة من الشراء والتخصيص إلى الإهلاك والاستبعاد."],
      problem: ["Asset registers kept separately from purchases and finance can leave ownership, location and depreciation schedules unclear.", "قد يؤدي فصل سجل الأصول عن المشتريات والمالية إلى غموض المسؤولية والموقع وجداول الإهلاك."],
      features: [[["Asset register and location", "Record asset identity, category and assigned location or custodian."], ["سجل الأصل وموقعه", "سجّل هوية الأصل وفئته وموقعه أو الموظف المسؤول عنه."]], [["Capitalisation and depreciation", "Configure depreciation schedules and account mappings for eligible assets."], ["الرسملة والإهلاك", "اضبط جداول الإهلاك وربط الحسابات للأصول المؤهلة."]], [["Movement and disposal", "Record supported asset transfers, maintenance references and disposal events."], ["النقل والاستبعاد", "سجّل نقل الأصل ومراجع صيانته وعمليات الاستبعاد المدعومة."]]],
      flow: [["Purchase", "Asset record", "Assignment & depreciation", "Transfer / disposal"], ["شراء", "سجل الأصل", "تخصيص وإهلاك", "نقل / استبعاد"]],
      example: ["A finance team capitalises a purchased machine, assigns it to a production site, reviews its depreciation entry and records disposal after an approved retirement.", "يرسمل فريق المالية آلة مشتراة، ويخصصها لموقع إنتاج، ويراجع قيد إهلاكها، ثم يسجل استبعادها بعد اعتماد الإحلال."],
      industries: [["Manufacturing", "Healthcare", "Multi-branch operations"], ["التصنيع", "الرعاية الصحية", "العمليات متعددة الفروع"]],
      connections: [["Accounting", "Buying", "Maintenance"], ["المحاسبة", "المشتريات", "الصيانة"]],
      metrics: [["Asset book value", "Depreciation schedule", "Assets by location"], ["القيمة الدفترية", "جدول الإهلاك", "الأصول حسب الموقع"]],
      delivery: ["Core: asset records and supported accounting transactions. Configuration: categories, depreciation methods, accounts and policies. Custom work: barcode tracking or specialist maintenance integration.", "الأساس: سجلات الأصول والمعاملات المحاسبية المتاحة. الإعداد: الفئات وطرق الإهلاك والحسابات والسياسات. التطوير: تتبع الباركود أو تكامل صيانة متخصص."],
      faq: [[["Does ERPNext calculate depreciation?", "Depreciation schedules and accounting entries are supported when the asset and finance setup is configured appropriately."], ["هل يحسب ERPNext الإهلاك؟", "تدعم المنظومة جداول الإهلاك وقيودها بعد إعداد الأصل والمالية بالشكل المناسب."]], [["Can assets be scanned by barcode?", "Confirm supported barcode flows in your release; custom label or scanning workflows may require configuration or development."], ["هل يمكن قراءة الأصول بالباركود؟", "تحقّق من تدفقات الباركود في إصدارك؛ وقد تتطلب الملصقات أو القراءة تخصيصًا أو تطويرًا."]]]
    },
    {
      slug: "quality", title: ["Quality", "الجودة"], icon: "◉",
      intro: ["Make defined quality checks part of receiving, production or delivery processes, rather than separate untraceable notes.", "اجعل فحوصات الجودة المحددة جزءًا من الاستلام أو الإنتاج أو التسليم بدلًا من ملاحظات منفصلة يصعب تتبعها."],
      problem: ["When inspection results are not connected to the transaction or item, teams may repeat defects or release nonconforming materials.", "حين لا ترتبط نتائج الفحص بالمعاملة أو الصنف، قد تتكرر العيوب أو تُصرف مواد غير مطابقة."],
      features: [[["Inspection criteria", "Define the quality parameters and acceptance checks used for an item or operation."], ["معايير الفحص", "حدّد معايير الجودة وفحوصات القبول للصنف أو العملية."]], [["Inspection record", "Record a result against the relevant transaction or production stage where configured."], ["سجل الفحص", "سجّل نتيجة الفحص على المعاملة أو مرحلة الإنتاج ذات الصلة بعد الإعداد."]], [["Non-conformance follow-up", "Use recorded outcomes to guide hold, rework or supplier follow-up under company procedure."], ["متابعة عدم المطابقة", "استخدم نتائج الفحص لتوجيه الحجز أو إعادة العمل أو مراجعة المورد وفق الإجراء المعتمد."]]],
      flow: [["Receipt / operation", "Quality inspection", "Accept / hold", "Follow-up"], ["استلام / عملية", "فحص الجودة", "قبول / حجز", "متابعة"]],
      example: ["A receiving inspector checks a supplier batch against documented tolerances, records a failed dimension and holds the material for purchasing and quality review.", "يفحص مسؤول الاستلام تشغيلة المورد وفق السماحات الموثقة، ويسجل بُعدًا غير مطابق ويحجز المادة لمراجعة الجودة والمشتريات."],
      industries: [["Manufacturing", "Food and beverage", "Medical supply"], ["التصنيع", "الأغذية والمشروبات", "المستلزمات الطبية"]],
      connections: [["Buying", "Stock", "Manufacturing", "Selling"], ["المشتريات", "المخزون", "التصنيع", "المبيعات"]],
      metrics: [["Inspection pass rate", "Non-conformance count", "Supplier quality trend"], ["نسبة اجتياز الفحص", "حالات عدم المطابقة", "اتجاه جودة المورد"]],
      delivery: ["Core: quality inspections and linked records where supported. Configuration: templates, parameters and checkpoints. Custom work: regulated quality systems, advanced CAPA or laboratory integrations beyond standard functionality.", "الأساس: فحوصات الجودة والسجلات المرتبطة حيثما كانت مدعومة. الإعداد: النماذج والمعايير ونقاط الفحص. التطوير: أنظمة الجودة المنظمة أو CAPA المتقدم أو تكامل المختبر خارج الوظائف القياسية."],
      faq: [[["Is this a certified QMS?", "ERPNext quality features are not a substitute for evaluating regulatory, certification or validation obligations."], ["هل يعد هذا نظام QMS معتمدًا؟", "لا تغني إمكانات الجودة في ERPNext عن تقييم متطلبات التنظيم أو الاعتماد أو التحقق."]], [["Can inspections block stock use?", "The hold and release procedure depends on connected workflows and permissions; validate the controls in a test environment."], ["هل يمكن منع استخدام المواد حتى الفحص؟", "يعتمد الحجز والإفراج على سير العمل والصلاحيات المرتبطة؛ تحقّق من الضوابط في بيئة اختبار."]]]
    },
    {
      slug: "support", title: ["Support", "الدعم الفني"], icon: "⌁",
      intro: ["Give customer issues a trackable service record with ownership, status and a documented resolution.", "امنح مشكلات العملاء سجل خدمة قابلًا للتتبع يتضمن المسؤول والحالة والحل الموثق."],
      problem: ["Requests arriving through multiple channels can be overlooked, duplicated or closed without a clear record of what resolved them.", "قد تُهمل الطلبات الواردة من قنوات متعددة أو تتكرر أو تغلق دون توثيق سبب الحل."],
      features: [[["Issue intake and assignment", "Capture a customer issue and assign it to the right support owner or team."], ["تسجيل المشكلة وتوزيعها", "سجّل مشكلة العميل ووزعها على مسؤول الدعم أو الفريق المناسب."]], [["Status and communication history", "Track progress and keep notes or communications with the service record."], ["الحالة وسجل التواصل", "تابع التقدم واحتفظ بالملاحظات والمراسلات ضمن سجل الخدمة."]], [["Service levels and review", "Use configured priorities or service-level tracking and review unresolved issues."], ["مستويات الخدمة والمراجعة", "استخدم الأولويات أو تتبع مستوى الخدمة بعد إعداده، وراجع المشكلات غير المحلولة."]]],
      flow: [["Customer query", "Issue record", "Assignment & work", "Resolution"], ["استفسار العميل", "سجل المشكلة", "توزيع ومعالجة", "حل"]],
      example: ["A customer reports an incorrect delivery, support links the issue to the customer and order, assigns a warehouse investigation and documents the replacement.", "يبلغ العميل عن تسليم غير صحيح؛ يربط الدعم المشكلة بالعميل والطلب، ويكلف المخزن بالتحقق، ويوثق إرسال البديل."],
      industries: [["Distribution", "SaaS and services", "Equipment support"], ["التوزيع", "البرمجيات والخدمات", "دعم المعدات"]],
      connections: [["CRM", "Selling", "Projects", "Stock"], ["CRM", "المبيعات", "المشاريع", "المخزون"]],
      metrics: [["Open issues by age", "First response time", "Resolution status"], ["المشكلات المفتوحة حسب العمر", "زمن الاستجابة الأول", "حالة الحل"]],
      delivery: ["Core: issue records and supported service tracking. Configuration: issue types, assignment, priorities and notifications. Custom work: customer portal, omnichannel support or SLA automation beyond the configured feature set.", "الأساس: سجلات المشكلات وتتبع الخدمة المتاح. الإعداد: أنواع المشكلات والتوزيع والأولويات والتنبيهات. التطوير: بوابة العملاء أو الدعم متعدد القنوات أو أتمتة SLA خارج الميزات المضبوطة."],
      faq: [[["Can customers submit tickets themselves?", "A public or customer portal depends on the deployed website and permissions; configure or develop it deliberately."], ["هل يستطيع العميل إرسال تذكرة بنفسه؟", "تعتمد بوابة العملاء على إعداد الموقع والصلاحيات، ويجب ضبطها أو تطويرها بعناية."]], [["Does support include automated SLAs?", "Service-level features vary by version and setup; review the exact rules and escalation behavior before promising targets."], ["هل يشمل الدعم اتفاقيات خدمة آلية؟", "تختلف ميزات مستوى الخدمة حسب الإصدار والإعداد؛ راجع القواعد والتصعيد قبل تحديد المستهدفات."]]]
    },
    {
      slug: "e-commerce", title: ["Website & E-Commerce", "الموقع والتجارة الإلكترونية"], icon: "⌘",
      intro: ["Connect a product catalogue and online customer journey with configured website, selling and stock processes.", "اربط كتالوج المنتجات ورحلة العميل الإلكترونية بدورات الموقع والمبيعات والمخزون بعد إعدادها."],
      problem: ["A separate storefront can leave product data, availability and orders to be reconciled manually with ERP records.", "قد يترك المتجر المنفصل بيانات المنتجات والتوافر والطلبات للمطابقة اليدوية مع سجلات ERP."],
      features: [[["Product catalogue", "Publish suitable item information and product groupings to the configured website."], ["كتالوج المنتجات", "اعرض بيانات الأصناف والتصنيفات المناسبة على الموقع بعد ضبطه."]], [["Online order hand-off", "Connect incoming orders to a fulfilment process where the site and payment setup supports it."], ["تسليم الطلب الإلكتروني", "اربط الطلبات الواردة بدورة التنفيذ وفق دعم إعداد الموقع والدفع."]], [["Content and customer experience", "Manage selected website pages and links to commerce workflows; validate features for the installed version."], ["المحتوى وتجربة العميل", "أدر صفحات الموقع المختارة وروابط دورة التجارة، وتحقق من ميزات الإصدار المثبت."]]],
      flow: [["Product catalogue", "Customer order", "Payment review", "Fulfilment"], ["كتالوج المنتجات", "طلب العميل", "مراجعة الدفع", "التنفيذ"]],
      example: ["A parts seller publishes selected stock items, receives an online enquiry or order through its configured storefront, then verifies availability before confirming dispatch.", "ينشر بائع قطع غيار أصنافًا مختارة، ويستقبل طلبًا أو استفسارًا عبر متجره المضبوط، ثم يتحقق من التوافر قبل تأكيد الشحن."],
      industries: [["Retail", "Wholesale", "Direct-to-consumer"], ["التجزئة", "الجملة", "البيع المباشر للمستهلك"]],
      connections: [["Selling", "Stock", "Accounting", "CRM"], ["المبيعات", "المخزون", "المحاسبة", "CRM"]],
      metrics: [["Catalogue coverage", "Order status", "Online-to-fulfilment time"], ["تغطية الكتالوج", "حالة الطلب", "زمن التنفيذ الإلكتروني"]],
      delivery: ["Core: website and commerce capabilities available in the installed ERPNext release. Configuration: website, catalogue, pricing, payment and fulfilment. Third-party: external commerce platforms and payment providers. Custom work: storefront UX, checkout or integrations not native to the installed apps.", "الأساس: إمكانات الموقع والتجارة المتاحة في إصدار ERPNext المثبت. الإعداد: الموقع والكتالوج والتسعير والدفع والتنفيذ. طرف ثالث: منصات المتاجر ومزودو الدفع الخارجيون. التطوير: تجربة المتجر أو الدفع أو التكاملات غير المتاحة في التطبيقات المثبتة."],
      faq: [[["Is ERPNext a full marketplace platform?", "Do not assume marketplace features. External storefronts or marketplace channels may need third-party applications and custom integration."], ["هل ERPNext منصة سوق إلكترونية متكاملة؟", "لا نفترض ميزات الأسواق الإلكترونية؛ قد تتطلب القنوات الخارجية تطبيقات من طرف ثالث وتكاملًا مخصصًا."]], [["Can every payment provider be connected?", "Payment availability depends on provider, country, release and connector. Confirm the integration before designing checkout."], ["هل يمكن ربط أي مزود دفع؟", "يعتمد الدفع على المزود والدولة والإصدار والموصل؛ تحقّق من التكامل قبل تصميم إتمام الشراء."]]]
    },
    {
      slug: "maintenance", title: ["Maintenance", "الصيانة"], icon: "⟳",
      intro: ["Plan service commitments and maintenance activity around equipment, customers and the operational record.", "خطط لالتزامات الخدمة وأنشطة الصيانة حول المعدات والعملاء والسجل التشغيلي."],
      problem: ["Missed maintenance dates and undocumented service visits can disrupt operations and make recurring costs hard to review.", "قد تعطل مواعيد الصيانة الفائتة والزيارات غير الموثقة التشغيل، وتصعّب مراجعة التكلفة المتكررة."],
      features: [[["Maintenance schedule", "Define service dates or intervals for eligible assets and equipment."], ["جدول الصيانة", "حدّد مواعيد أو فترات الخدمة للأصول والمعدات المؤهلة."]], [["Visit and maintenance record", "Record the planned or completed service activity against the relevant customer or asset."], ["سجل الزيارة والصيانة", "وثّق نشاط الخدمة المخطط أو المنفذ على العميل أو الأصل المعني."]], [["Service follow-up", "Review upcoming commitments and link eligible work to projects, stock or selling."], ["متابعة الخدمة", "راجع الالتزامات القادمة واربط الأعمال المناسبة بالمشاريع أو المخزون أو المبيعات."]]],
      flow: [["Service agreement", "Schedule", "Visit / work", "Completion record"], ["اتفاق خدمة", "جدولة", "زيارة / عمل", "سجل الإنجاز"]],
      example: ["An equipment provider sets service intervals for installed machines, reviews due visits each week, dispatches a technician and records the parts used.", "يحدد مورّد معدات فترات خدمة الآلات المركبة، ويراجع الزيارات المستحقة أسبوعيًا، ويرسل فنيًا ويسجل قطع الغيار المستخدمة."],
      industries: [["Equipment suppliers", "Facilities", "Industrial service"], ["مورّدو المعدات", "إدارة المرافق", "الخدمات الصناعية"]],
      connections: [["Assets", "Stock", "Projects", "Selling"], ["الأصول", "المخزون", "المشاريع", "المبيعات"]],
      metrics: [["Due maintenance", "Visit completion", "Parts used per job"], ["الصيانة المستحقة", "إنجاز الزيارات", "قطع الغيار لكل مهمة"]],
      delivery: ["Core: maintenance schedules and records where available in the installed version. Configuration: asset links, intervals and service policies. Custom work: technician dispatch, maps, mobile checklists or advanced field-service planning.", "الأساس: جداول وسجلات الصيانة المتاحة في الإصدار المثبت. الإعداد: ربط الأصول والفترات وسياسات الخدمة. التطوير: توزيع الفنيين والخرائط وقوائم الفحص المحمولة أو تخطيط الخدمة الميدانية المتقدم."],
      faq: [[["Can technicians use a mobile work order?", "Mobile usability depends on the interface and permissions; a dedicated field-service experience may need configuration or custom development."], ["هل يستخدم الفني أمر عمل على الهاتف؟", "تعتمد تجربة الهاتف على الواجهة والصلاحيات؛ وقد تتطلب خدمة ميدانية مخصصة إعدادًا أو تطويرًا."]], [["Does it automatically guarantee preventive maintenance?", "The system can track configured schedules; reminders and operational completion still depend on correct setup and team adoption."], ["هل تضمن الصيانة الوقائية تلقائيًا؟", "يمكن للنظام تتبع الجداول المضبوطة، لكن التذكير والتنفيذ يعتمدان على الإعداد والتزام الفريق."]]]
    }
  ],
  moduleBenefits: {
    accounting: [["Review receivables, payables and period balances from posted activity.", "Reconcile payments and maintain transaction records through the close."], ["مراجعة الذمم والأرصدة وحركة الفترة من المعاملات المرحلة.", "مطابقة المدفوعات وضبط الإقفال من سجلات مترابطة."]],
    crm: [["Review qualified demand and pipeline movement.", "See lead ownership and the next follow-up due."], ["مراجعة الفرص المؤهلة وحركة مسار البيع.", "معرفة مسؤول العميل المحتمل والمتابعة المستحقة."]],
    selling: [["Review sales order status and outstanding invoices.", "Coordinate promised quantities, delivery and invoicing from linked documents."], ["مراجعة حالة أوامر البيع والفواتير المستحقة.", "تنسيق الكميات والتسليم والفوترة من مستندات مترابطة."]],
    buying: [["Review purchasing commitments and approval status.", "Track order quantities, receipts and supplier bills in the procurement flow."], ["مراجعة التزامات الشراء وحالة اعتمادها.", "متابعة كميات الأوامر والاستلام وفواتير المورد في دورة الشراء."]],
    stock: [["Review inventory valuation and reorder exposure by location.", "Use consistent item locations and traceable movement records."], ["مراجعة تقييم المخزون واحتياجات إعادة الطلب حسب الموقع.", "الاعتماد على مواقع أصناف موحدة وحركات قابلة للتتبع."]],
    manufacturing: [["Compare planned work with production progress and recorded material use.", "Follow work orders and record component consumption and output."], ["مقارنة خطة الإنتاج بالتقدم واستهلاك المواد المسجل.", "متابعة أوامر التشغيل وتسجيل استهلاك المكونات والناتج."]],
    projects: [["Review project effort, overdue tasks and recorded costs.", "See task ownership, due dates and timesheets in project context."], ["مراجعة جهد المشروع والمهام المتأخرة والتكاليف المسجلة.", "رؤية مسؤول المهمة وموعدها وساعات العمل ضمن سياق المشروع."]],
    hrms: [["Review configured staffing, attendance and payroll summaries with restricted access.", "Employees and HR manage supported requests and records within the configured workflow."], ["مراجعة ملخصات الموظفين والحضور والرواتب بصلاحيات مقيدة.", "يتابع الموظف وفريق HR الطلبات والسجلات المدعومة ضمن سير العمل المضبوط."]],
    pos: [["Review branch sales and payment settlement records.", "Record counter sales using configured items, taxes and payment modes."], ["مراجعة مبيعات الفرع وسجلات تسوية المدفوعات.", "تسجيل مبيعات نقطة البيع بالأصناف والضرائب ووسائل الدفع المضبوطة."]],
    assets: [["Review asset value, depreciation and location records.", "Maintain asset assignment and movement history."], ["مراجعة قيمة الأصل وإهلاكه وموقعه.", "تحديث تخصيص الأصل وسجل حركته."]],
    quality: [["Review recorded inspection results and recurring non-conformance.", "Capture checks at defined receiving or production process points."], ["مراجعة نتائج الفحص وحالات عدم المطابقة المتكررة.", "تسجيل الفحوصات في نقاط الاستلام أو الإنتاج المحددة."]],
    support: [["Review unresolved issues and service workload.", "Assign, update and close customer issues with a documented history."], ["مراجعة المشكلات المفتوحة وعبء الخدمة.", "توزيع مشكلات العملاء وتحديثها وإغلاقها بسجل موثق."]],
    "e-commerce": [["Review online catalogue and order hand-off visibility.", "Check item data, availability and orders across the configured flow."], ["مراجعة وضوح الكتالوج الإلكتروني وتسليم الطلبات.", "التحقق من بيانات الأصناف وتوافرها والطلبات ضمن الدورة المضبوطة."]],
    maintenance: [["Review due service visits and scheduled maintenance activity.", "Plan service visits and record work and parts against the relevant asset or customer."], ["مراجعة زيارات الخدمة المستحقة وأنشطة الصيانة المجدولة.", "تخطيط الزيارة وتسجيل العمل وقطع الغيار على الأصل أو العميل المعني."]]
  },
  services: [
    { slug: "implementation", icon: "01", title: ["ERPNext Implementation", "تنفيذ ERPNext"], intro: ["A phased ERP rollout that starts with the way your teams actually work, then configures and tests the agreed processes.", "تنفيذ مرحلي يبدأ بطريقة عمل فرقك الفعلية، ثم يضبط العمليات المتفق عليها ويختبرها."], detail: ["We map business processes, define a fit-gap, configure roles and master data, migrate approved records and rehearse real transactions before go-live.", "نرسم العمليات ونحلل الملاءمة والفجوات، ونضبط الأدوار والبيانات الأساسية، ونرحّل السجلات المعتمدة، ثم نتدرب على معاملات حقيقية قبل الإطلاق."], stages: [["Discover", "Map workflows"], ["Configure", "Set roles & data"], ["Validate", "Test scenarios"], ["Launch", "Support adoption"]], stagesAr: [["اكتشاف", "رسم العمليات"], ["إعداد", "الأدوار والبيانات"], ["تحقق", "اختبار السيناريوهات"], ["إطلاق", "دعم التبني"]], modules: ["Accounting", "Stock", "Selling", "HRMS"] },
    { slug: "customization", icon: "02", title: ["Customization", "التخصيص والتطوير"], intro: ["Close a verified process gap with maintainable configuration or custom development—not a change made just because it is possible.", "عالج فجوة تشغيلية مؤكدة بإعداد قابل للصيانة أو تطوير مخصص، لا بتعديل لمجرد إمكانه."], detail: ["We assess standard functionality first, document the desired outcome and version constraints, then develop, test and document only the extension that is justified.", "نقيّم الوظائف القياسية أولًا، ونوثق النتيجة المطلوبة وقيود الإصدار، ثم نطور ونختبر ونوثق الإضافة المبررة فقط."], stages: [["Fit-gap", "Check native options"], ["Design", "Agree acceptance"], ["Build", "Extend safely"], ["Maintain", "Document upgrades"]], stagesAr: [["ملاءمة وفجوات", "فحص القياسي"], ["تصميم", "معايير القبول"], ["تطوير", "إضافة آمنة"], ["صيانة", "توثيق التحديثات"]], modules: ["HRMS", "Selling", "Stock", "Projects"] },
    { slug: "migration", icon: "03", title: ["Data Migration", "ترحيل البيانات"], intro: ["Move the records that support the new operating model through profiling, mapping, cleansing and reconciled test loads.", "انقل السجلات اللازمة لنموذج التشغيل الجديد عبر فحص البيانات وربطها وتنقيتها وتجارب تحميل قابلة للمطابقة."], detail: ["Together we define data owners, scope, historical depth and reconciliation rules; trial migrations expose quality issues before a controlled cutover.", "نحدد معًا ملاك البيانات ونطاقها وعمق التاريخ وقواعد المطابقة؛ وتكشف التجارب مشاكل الجودة قبل النقل النهائي المنضبط."], stages: [["Profile", "Measure quality"], ["Map", "Define ownership"], ["Trial load", "Reconcile totals"], ["Cut over", "Approve sign-off"]], stagesAr: [["فحص", "قياس الجودة"], ["ربط", "تحديد المسؤولية"], ["تحميل تجريبي", "مطابقة الأرصدة"], ["نقل نهائي", "اعتماد النتائج"]], modules: ["Accounting", "Stock", "CRM", "HRMS"] },
    { slug: "integration", icon: "04", title: ["Systems Integration", "تكامل الأنظمة"], intro: ["Connect ERPNext with a verified business system through a secure, owned interface and a clear exception path.", "اربط ERPNext بنظام أعمال تم التحقق منه عبر واجهة آمنة ومملوكة ومسار واضح لمعالجة الاستثناءات."], detail: ["We agree system ownership, data direction, authentication, least-privilege access, retries and monitoring before connecting any production data.", "نتفق على ملكية الأنظمة واتجاه البيانات والمصادقة وأقل صلاحية لازمة وإعادة المحاولة والمراقبة قبل ربط بيانات الإنتاج."], stages: [["Inventory", "Map systems"], ["Contract", "Define API & access"], ["Connect", "Test edge cases"], ["Operate", "Monitor errors"]], stagesAr: [["حصر", "رسم الأنظمة"], ["اتفاق", "API وصلاحيات"], ["ربط", "اختبار الحالات"], ["تشغيل", "مراقبة الأخطاء"]], modules: ["Selling", "Accounting", "Stock", "E-Commerce"] },
    { slug: "deployment", icon: "05", title: ["Deployment & Hosting", "النشر والاستضافة"], intro: ["Choose a deployment model around data residency, availability, recovery and operational ownership.", "اختر نموذج نشر يناسب موقع البيانات والتوافر والاستعادة ومسؤولية التشغيل."], detail: ["We document environments, backups, upgrades, monitoring, access and recovery responsibilities. Hosting availability is agreed for your chosen provider; no provider is assumed.", "نوثق البيئات والنسخ الاحتياطية والترقيات والمراقبة والوصول ومسؤوليات الاستعادة. ويُتفق على توافر الاستضافة وفق المزود المختار دون افتراض مزود بعينه."], stages: [["Assess", "Security & sizing"], ["Prepare", "Environments & backup"], ["Deploy", "Validate access"], ["Operate", "Patch & recover"]], stagesAr: [["تقييم", "الأمن والموارد"], ["تجهيز", "بيئات ونسخ"], ["نشر", "التحقق من الوصول"], ["تشغيل", "تحديث واستعادة"]], modules: ["Framework", "Accounting", "HRMS"] },
    { slug: "training", icon: "06", title: ["Training & Adoption", "التدريب وتبني النظام"], intro: ["Prepare each role to complete its real work in the system, with examples drawn from approved operating procedures.", "أهّل كل دور لإنجاز عمله الفعلي داخل النظام بأمثلة مستمدة من الإجراءات المعتمدة."], detail: ["Role-based sessions combine demonstrations, guided practice, job aids and feedback; managers rehearse approvals and exception handling before rollout.", "تجمع الجلسات حسب الدور بين الشرح والتطبيق الموجه وأدلة العمل والتغذية الراجعة؛ ويتدرب المديرون على الاعتماد ومعالجة الاستثناءات قبل الإطلاق."], stages: [["Assess", "Identify roles"], ["Prepare", "Use real scenarios"], ["Practice", "Guided tasks"], ["Reinforce", "Review adoption"]], stagesAr: [["تقييم", "تحديد الأدوار"], ["إعداد", "سيناريوهات واقعية"], ["تطبيق", "مهام موجهة"], ["ترسيخ", "مراجعة التبني"]], modules: ["Accounting", "HRMS", "Stock", "Selling"] },
    { slug: "support", icon: "07", title: ["Ongoing Support", "الدعم المستمر"], intro: ["Keep an agreed route for incidents, user questions, system changes and release planning after go-live.", "وفّر مسارًا متفقًا عليه للحوادث واستفسارات المستخدمين وتغييرات النظام والتخطيط للإصدارات بعد الإطلاق."], detail: ["We establish support scope, response expectations, escalation contacts and change approval. Service levels are defined contractually rather than promised by a website.", "نحدد نطاق الدعم وتوقعات الاستجابة وجهات التصعيد واعتماد التغييرات. تُحدد مستويات الخدمة تعاقديًا لا بمجرد وعد على الموقع."], stages: [["Report", "Capture impact"], ["Triage", "Assess priority"], ["Resolve", "Document change"], ["Review", "Plan prevention"]], stagesAr: [["إبلاغ", "تسجيل الأثر"], ["فرز", "تحديد الأولوية"], ["حل", "توثيق التغيير"], ["مراجعة", "منع التكرار"]], modules: ["ERPNext", "Frappe HR", "Integrations"] },
    { slug: "online-store", icon: "08", title: ["Online Store", "المتجر الإلكتروني"], intro: ["Launch an online store connected to ERPNext, so products, prices, stock and orders live in one shared record.", "أطلق متجرًا إلكترونيًا مرتبطًا بـ ERPNext، لتبقى المنتجات والأسعار والمخزون والطلبات في سجل واحد مشترك."], detail: ["We agree the storefront approach—ERPNext's website features or a separate platform—then design the catalogue, checkout and payment journey and connect orders, stock and invoices to ERPNext. Payment gateways, shipping providers and marketplace channels depend on country, provider and the available connectors.", "نتفق على أسلوب المتجر—إمكانات موقع ERPNext أو منصة مستقلة—ثم نصمم الكتالوج ورحلة الشراء والدفع، ونربط الطلبات والمخزون والفواتير بـ ERPNext. تعتمد بوابات الدفع وشركات الشحن وقنوات الأسواق الإلكترونية على الدولة والمزود والموصلات المتاحة."], stages: [["Plan", "Catalogue & journey"], ["Design", "Storefront & checkout"], ["Connect", "Orders, stock & payment"], ["Launch", "Test & go live"]], stagesAr: [["تخطيط", "الكتالوج ورحلة العميل"], ["تصميم", "واجهة المتجر والدفع"], ["ربط", "الطلبات والمخزون والدفع"], ["إطلاق", "اختبار وتشغيل"]], modules: ["E-Commerce", "Selling", "Stock", "Accounting"] },
    { slug: "mobile-apps", icon: "09", title: ["Mobile Apps", "تطبيقات الهاتف"], intro: ["iOS and Android apps for your customers, field teams or employees, connected securely to ERPNext.", "تطبيقات iOS وAndroid لعملائك أو فرقك الميدانية أو موظفيك، متصلة بأمان مع ERPNext."], detail: ["We start from the people using the app and the tasks they must finish on the move, then design the screens, define the API, authentication and role permissions, and build, test and publish the app. App-store publishing, push notifications and offline behaviour are scoped and tested explicitly—never assumed.", "نبدأ من مستخدمي التطبيق والمهام التي ينجزونها أثناء التنقل، ثم نصمم الشاشات ونحدد واجهات API والمصادقة وصلاحيات الأدوار، ونطوّر التطبيق ونختبره وننشره. يُحدَّد النشر على المتاجر والإشعارات والعمل دون اتصال ويُختبر صراحةً، ولا يُفترض مسبقًا."], stages: [["Discover", "Users & tasks"], ["Design", "Screens & flows"], ["Build", "App & secure API"], ["Publish", "Test & release"]], stagesAr: [["اكتشاف", "المستخدمون والمهام"], ["تصميم", "الشاشات والتدفقات"], ["تطوير", "التطبيق وAPI آمن"], ["نشر", "اختبار وإطلاق"]], modules: ["HRMS", "Selling", "Stock", "Support"] },
    { slug: "pwa-apps", icon: "10", title: ["PWA Apps", "تطبيقات PWA"], intro: ["Installable web apps that open from the home screen on any device—one codebase, no app-store wait.", "تطبيقات ويب قابلة للتثبيت تُفتح من الشاشة الرئيسية على أي جهاز—كود واحد ودون انتظار متاجر التطبيقات."], detail: ["A PWA suits employee self-service, field work and customer portals. We design a fast, responsive interface, connect it to ERPNext through a documented API with role-based access, and agree which capabilities—installation, notifications or offline use—are built and tested on your devices.", "تناسب تطبيقات PWA الخدمة الذاتية للموظفين والعمل الميداني وبوابات العملاء. نصمم واجهة سريعة ومتجاوبة، ونربطها بـ ERPNext عبر API موثق بصلاحيات حسب الدور، ونتفق على الإمكانات—التثبيت أو الإشعارات أو العمل دون اتصال—التي تُبنى وتُختبر على أجهزتك."], stages: [["Scope", "Users & features"], ["Design", "Responsive interface"], ["Build", "API & security"], ["Roll out", "Install & support"]], stagesAr: [["تحديد", "المستخدمون والميزات"], ["تصميم", "واجهة متجاوبة"], ["تطوير", "API وأمان"], ["إطلاق", "تثبيت ودعم"]], modules: ["HRMS", "Projects", "Support", "Selling"] }
  ],
  // Articles. Figures in examples are illustrative and labelled as such.
  articleCategories: {"choose": ["Choosing and implementing ERP", "اختيار وتنفيذ ERP"], "manufacturing": ["Manufacturing and cost", "التصنيع والتكلفة"], "stock": ["Stock", "المخزون"], "sales": ["Sales and collection", "المبيعات والتحصيل"]},
  // Featured article first in the index. Most articles are Arabic only (empty English title).
  featuredArticle: "product-cost",
  articles: [
 {
  "slug": "erp-vs-excel",
  "published": "2026-12-02",
  "category": "choose",
  "cta": "demo",
  "pages": [],
  "title": [
   "",
   "إمتى شركتك تحتاج نظام ERP بدل Excel؟"
  ],
  "summary": [
   "",
   "Excel أداة ممتازة في البداية، لكن مع نمو الشركة بيبدأ يكلّفك وقت وأخطاء. دي 8 علامات إن الوقت جه تنقل شغلك لنظام واحد."
  ],
  "keys": [
   [],
   [
    "Excel مش غلط؛ المشكلة لما كل قسم يبقى له ملف لوحده.",
    "لو مش بتعرف المكسب غير آخر الشهر، دي علامة مهمة.",
    "ابدأ بالقسم اللي بيوجعك أكتر، مش بكل حاجة مرة واحدة."
   ]
  ],
  "blocks": [
   {
    "p": [
     "",
     "أغلب الشركات بتبدأ بـ Excel، وده طبيعي: سهل ومرن ومش محتاج تدريب. بس مع زيادة العملاء والأصناف والموظفين، الملفات بتكتر، وكل واحد بيشتغل على نسخة، والأرقام بتبعد عن بعضها."
    ]
   },
   {
    "h2": [
     "",
     "8 علامات إن Excel مبقاش كفاية"
    ]
   },
   {
    "ol": [
     [],
     [
      "نفس الرقم بيتكتب أكتر من مرة: المبيعات تكتب الفاتورة، والمخزن يكتب الصرف، والحسابات تكتب القيد.",
      "رصيد المخزن في الشيت مختلف عن الموجود فعلًا على الرف.",
      "مش عارف تكلفة المنتج أو مكسب كل صنف إلا بحسبة طويلة.",
      "تقارير آخر الشهر بتاخد أيام، وبيعملها موظف واحد بس.",
      "محدش عارف بالظبط مين من العملاء متأخر في السداد وبكام.",
      "لو موظف ساب الشغل، جزء من المعلومات بيمشي معاه.",
      "مفيش صلاحيات: أي حد يقدر يعدّل أي رقم من غير ما حد يعرف.",
      "بتفتح فرع أو مخزن جديد، والملفات بتتضاعف."
     ]
    ]
   },
   {
    "h2": [
     "",
     "إيه اللي بيتغير مع نظام ERP؟"
    ]
   },
   {
    "p": [
     "",
     "نظام ERP بيجمع المبيعات والمشتريات والمخازن والإنتاج والحسابات والموارد البشرية في قاعدة بيانات واحدة. الحركة بتتسجل مرة واحدة في مكانها، وكل الأقسام بتشوف نفس الرقم. ولكل مستخدم صلاحيات، وكل تعديل بيتسجل باسم اللي عمله."
    ]
   },
   {
    "table": {
     "head": [
      [],
      [
       "البند",
       "مع Excel",
       "مع نظام ERP"
      ]
     ],
     "rows": [
      [
       [],
       [
        "تسجيل الحركة",
        "في أكتر من ملف",
        "مرة واحدة في مكانها"
       ]
      ],
      [
       [],
       [
        "رصيد المخزن",
        "بيتحدّث بإيد حد",
        "بيتحدّث مع كل حركة"
       ]
      ],
      [
       [],
       [
        "التقارير",
        "حسبة يدوية آخر الشهر",
        "جاهزة في أي وقت"
       ]
      ],
      [
       [],
       [
        "الصلاحيات",
        "أي حد يعدّل أي حاجة",
        "كل موظف حسب دوره"
       ]
      ],
      [
       [],
       [
        "سجل التعديلات",
        "غالبًا مش موجود",
        "كل تعديل باسم صاحبه"
       ]
      ]
     ]
    }
   },
   {
    "h2": [
     "",
     "مش لازم تنقل كل حاجة مرة واحدة"
    ]
   },
   {
    "p": [
     "",
     "ممكن تبدأ بالمخازن والمبيعات والحسابات، وبعدها تضيف الإنتاج أو الموارد البشرية. والبيانات اللي في ملفات Excel، زي الأصناف والعملاء والأرصدة الافتتاحية، ممكن تتنقل للنظام وتتراجع قبل التشغيل."
    ]
   },
   {
    "note": [
     "",
     "لو عندك علامتين أو تلاتة من دول، الوقت مناسب تشوف ديمو على دورة شغل شبه شغلك."
    ]
   }
  ]
 },
 {
  "slug": "erp-questions",
  "published": "2026-12-02",
  "category": "choose",
  "cta": "demo",
  "pages": [],
  "title": [
   "",
   "10 أسئلة اسألها قبل ما تختار نظام ERP"
  ],
  "summary": [
   "",
   "اختيار نظام ERP قرار هيعيش معاك سنين. الأسئلة دي هتساعدك تقارن بين العروض وتعرف هتدفع في إيه بالظبط."
  ],
  "keys": [
   [],
   [
    "اطلب ديمو على دورة شغلك أنت، مش عرض عام.",
    "اعرف التكلفة الكاملة: تراخيص وتنفيذ واستضافة ودعم.",
    "اسأل بياناتك هتتخزن فين وتطلّعها إزاي."
   ]
  ],
  "blocks": [
   {
    "p": [
     "",
     "كل مزوّد هيقولك إن نظامه بيعمل كل حاجة. الأسئلة دي بتنقل الكلام من العموميات لتفاصيل شغلك، وتنفع مع أي نظام أو أي عرض."
    ]
   },
   {
    "h2": [
     "",
     "الأسئلة العشرة"
    ]
   },
   {
    "ol": [
     [],
     [
      "النظام بيغطي دورة شغلي من أولها لآخرها؟ اطلب يشرحولك عملية حقيقية من عندك، زي أمر بيع لحد التحصيل، أو أمر تشغيل لحد تكلفة المنتج.",
      "إيه اللي موجود جاهز، وإيه اللي محتاج إعداد، وإيه اللي محتاج تطوير؟ الفرق ده بيأثر على الوقت والتكلفة.",
      "التكلفة الكاملة كام؟ التراخيص، والتنفيذ، والاستضافة، والتدريب، والدعم السنوي، وأي تطوير إضافي.",
      "بياناتي هتتخزن فين، وأقدر أطلّعها كاملة لو غيّرت المزوّد؟",
      "النظام بيدعم العربي والفواتير والضرائب المطلوبة في مصر؟ اسأل عن الفاتورة الإلكترونية وطريقة الربط بالتفصيل.",
      "الصلاحيات شغالة إزاي؟ كل موظف يشوف إيه ويعدّل إيه؟",
      "مين هيدرّب الموظفين، وعلى إيه بالظبط؟",
      "هتنقلوا بياناتي القديمة إزاي، ومين هيراجعها قبل التشغيل؟",
      "أقدر أتابع الشغل من الموبايل؟",
      "لو حصلت مشكلة بعد التشغيل، مين هيرد وفي قد إيه؟"
     ]
    ]
   },
   {
    "h2": [
     "",
     "علامات تحذير"
    ]
   },
   {
    "list": [
     [],
     [
      "وعد بتشغيل كل حاجة في أيام من غير ما حد يفهم شغلك.",
      "سعر واحد من غير تفصيل لكل بند.",
      "رفض إنك تشوف النظام شغال قبل التعاقد.",
      "مفيش خطة مكتوبة للتدريب ونقل البيانات."
     ]
    ]
   },
   {
    "note": [
     "",
     "اكتب إجابات كل مزوّد في جدول واحد، وقارن على نفس الأسئلة."
    ]
   }
  ]
 },
 {
  "slug": "erp-implementation-mistakes",
  "published": "2026-12-02",
  "category": "choose",
  "cta": "demo",
  "pages": [],
  "title": [
   "",
   "7 أخطاء بتفشّل مشروع تنفيذ ERP وإزاي تتجنبها"
  ],
  "summary": [
   "",
   "مشاريع ERP بتتعثر غالبًا بسبب طريقة التنفيذ، مش بسبب النظام نفسه. دي أكتر الأخطاء اللي بتتكرر وإزاي تتجنبها من البداية."
  ],
  "keys": [
   [],
   [
    "الإدارة لازم تكون جزء من المشروع، مش متفرجة.",
    "البيانات النضيفة أهم من الميزات الكتير.",
    "ابدأ بنطاق واضح، وزوّد بعد ما الأساس يشتغل."
   ]
  ],
  "blocks": [
   {
    "p": [
     "",
     "النظام نفسه نادرًا ما يكون السبب. الأخطاء دي بنشوفها بتتكرر، وكلها ممكن تتجنب لو اتعرفت من الأول."
    ]
   },
   {
    "h2": [
     "",
     "الأخطاء السبعة"
    ]
   },
   {
    "ol": [
     [],
     [
      "مفيش صاحب قرار: لازم يبقى فيه مسؤول من الإدارة يحسم الخلافات بين الأقسام ويعتمد طريقة الشغل.",
      "نطاق مفتوح: كل يوم طلب جديد قبل ما الأساس يشتغل. اكتب النطاق واتفق عليه.",
      "نقل بيانات بايظة: أكواد مكررة وأرصدة غلط. نضّف البيانات قبل ما تنقلها.",
      "تفصيل النظام على كل عادة قديمة: بعض الخطوات اليدوية سببها غياب النظام نفسه، فراجع طريقة الشغل قبل ما تطلب تطوير.",
      "تدريب ضعيف: الموظف اللي مش متدرب هيرجع للورق وExcel. درّب كل فريق على شغله الفعلي.",
      "تشغيل كل حاجة مرة واحدة من غير تجربة: جرّب دورة كاملة ببيانات حقيقية قبل البداية.",
      "مفيش متابعة بعد التشغيل: أول شهرين محتاجين دعم قريب ومراجعة للأرقام."
     ]
    ]
   },
   {
    "h2": [
     "",
     "خطوات تنفيذ آمنة"
    ]
   },
   {
    "ol": [
     [],
     [
      "افهم دورة الشغل والأدوار في كل قسم.",
      "اتفق على النطاق: إيه اللي هيشتغل في المرحلة الأولى.",
      "جهّز البيانات ونضّفها.",
      "اضبط النظام واختبره على حالات حقيقية.",
      "درّب كل فريق على دوره.",
      "شغّل وتابع الأرقام أول شهرين."
     ]
    ]
   },
   {
    "note": [
     "",
     "مدة التنفيذ بتختلف حسب حجم الشركة وعدد الأقسام وجاهزية البيانات."
    ]
   }
  ]
 },
 {
  "slug": "product-cost",
  "published": "2026-12-02",
  "title": [
   "How to calculate the real cost of a product in your factory",
   "إزاي تحسب تكلفة المنتج الحقيقية في مصنعك؟"
  ],
  "summary": [
   "Many factories price from material cost alone. Here is what a product really costs, with a worked example and the mistakes we see most.",
   "مصانع كتير بتسعّر على تكلفة الخامات بس. هنا هتعرف المنتج بيتكلف كام فعلًا، بمثال بالأرقام، وأكتر الأخطاء اللي بنقابلها."
  ],
  "blocks": [
   {
    "p": [
     "Ask a factory owner what a product costs and you often hear the price of its materials. That number is only part of the story. If the price is built on it, some products that look profitable may be losing money.",
     "لو سألت صاحب مصنع منتجه بيتكلف كام، غالبًا هيقولك سعر الخامات. الرقم ده جزء بس من الحقيقة. ولو التسعير مبني عليه، ممكن منتجات شكلها مكسبانة تكون بتخسر."
    ]
   },
   {
    "h2": [
     "What makes up the real cost?",
     "تكلفة المنتج بتتكون من إيه؟"
    ]
   },
   {
    "list": [
     [
      "Direct materials: everything that goes into the product, plus the share lost as scrap.",
      "Direct labour: the hours your workers spend making it, at what those hours cost you.",
      "Factory overheads: electricity, rent, maintenance, machine depreciation and supervisors, shared across what you produce."
     ],
     [
      "الخامات المباشرة: كل اللي بيدخل في المنتج، ومعاها النسبة اللي بتضيع هالك.",
      "العمالة المباشرة: الساعات اللي العمال بيشتغلوها في المنتج، بتكلفة الساعة الفعلية.",
      "المصاريف غير المباشرة: الكهرباء والإيجار والصيانة وإهلاك الماكينات والمشرفين، متوزعة على اللي بتنتجه."
     ]
    ]
   },
   {
    "h2": [
     "A worked example: a wooden chair",
     "مثال عملي: كرسي خشب"
    ]
   },
   {
    "note": [
     "The figures below are illustrative, not from a real factory.",
     "الأرقام هنا افتراضية للتوضيح، ومش من مصنع حقيقي."
    ]
   },
   {
    "table": {
     "head": [
      [
       "Item",
       "How it is calculated",
       "Cost (EGP)"
      ],
      [
       "البند",
       "طريقة الحساب",
       "التكلفة (جنيه)"
      ]
     ],
     "rows": [
      [
       [
        "Wood",
        "From the bill of materials",
        "600"
       ],
       [
        "الخشب",
        "من قائمة المواد",
        "600"
       ]
      ],
      [
       [
        "Fabric and foam",
        "From the bill of materials",
        "250"
       ],
       [
        "القماش والإسفنج",
        "من قائمة المواد",
        "250"
       ]
      ],
      [
       [
        "Fittings",
        "From the bill of materials",
        "50"
       ],
       [
        "الإكسسوارات",
        "من قائمة المواد",
        "50"
       ]
      ],
      [
       [
        "Wood scrap",
        "10% of the wood",
        "60"
       ],
       [
        "هالك الخشب",
        "10% من الخشب",
        "60"
       ]
      ],
      [
       [
        "Direct labour",
        "3 hours × 60 EGP",
        "180"
       ],
       [
        "العمالة المباشرة",
        "3 ساعات × 60 جنيه",
        "180"
       ]
      ],
      [
       [
        "Factory overheads",
        "3 hours × 60 EGP an hour",
        "180"
       ],
       [
        "المصاريف غير المباشرة",
        "3 ساعات × 60 جنيه للساعة",
        "180"
       ]
      ]
     ],
     "total": [
      [
       "Real cost",
       "1,320"
      ],
      [
       "التكلفة الحقيقية",
       "1,320"
      ]
     ]
    }
   },
   {
    "p": [
     "The overhead rate comes from monthly factory costs divided by working hours: 120,000 EGP ÷ 2,000 hours = 60 EGP an hour. Factories whose products use machines very differently often spread costs by machine hours instead.",
     "معدل المصاريف غير المباشرة جاي من قسمة مصاريف المصنع الشهرية على ساعات التشغيل: 120,000 جنيه ÷ 2,000 ساعة = 60 جنيه للساعة. ولو منتجاتك بتستخدم الماكينات بشكل مختلف جدًا، الأدق إنك توزّع على ساعات الماكينات."
    ]
   },
   {
    "h2": [
     "What happens if you only count materials?",
     "لو حسبت الخامات بس، إيه اللي هيحصل؟"
    ]
   },
   {
    "compare": [
     [
      "Material-only cost",
      "900 EGP",
      "Margin at a 1,500 EGP price: 600 EGP (40%)"
     ],
     [
      "تكلفة الخامات بس",
      "900 جنيه",
      "المكسب لو بعته بـ 1,500: 600 جنيه (40%)"
     ],
     [
      "Real cost",
      "1,320 EGP",
      "Margin at the same price: 180 EGP (12%)"
     ],
     [
      "التكلفة الحقيقية",
      "1,320 جنيه",
      "المكسب بنفس السعر: 180 جنيه (12%)"
     ]
    ]
   },
   {
    "p": [
     "In this example, the material-only figure is about a third below the real cost. A discount that looks safe at a 40% margin can wipe out a real margin of 12%.",
     "في المثال ده، تكلفة الخامات أقل من التكلفة الحقيقية بحوالي التلت. وخصم شكله آمن على مكسب 40% ممكن يضيّع المكسب الحقيقي اللي هو 12%."
    ]
   },
   {
    "h2": [
     "Five common costing mistakes",
     "خمس أخطاء شائعة في حساب التكلفة"
    ]
   },
   {
    "list": [
     [
      "Leaving out scrap and rejected units.",
      "Using an old purchase price for materials.",
      "Forgetting electricity, maintenance and machine depreciation.",
      "Spreading overheads evenly over products that use the factory very differently.",
      "Calculating cost once and never reviewing it as prices change."
     ],
     [
      "نسيان الهالك والوحدات المرفوضة.",
      "استخدام سعر شراء قديم للخامات.",
      "نسيان الكهرباء والصيانة وإهلاك الماكينات.",
      "توزيع المصاريف بالتساوي على منتجات بتستخدم المصنع بشكل مختلف.",
      "حساب التكلفة مرة واحدة وعدم مراجعتها لما الأسعار تتغير."
     ]
    ]
   },
   {
    "h2": [
     "How an ERP system keeps cost up to date",
     "إزاي نظام ERP بيخلي التكلفة محدّثة؟"
    ]
   },
   {
    "p": [
     "In ERPNext, each product has a bill of materials. When a work order runs, the materials actually issued are costed at their stock value, operating time is costed at each workstation's hourly rate, and scrap is recorded. The finished product's cost is built from those records, so you can compare actual cost with planned cost.",
     "في ERPNext، كل منتج ليه قائمة مواد. ولما أمر التشغيل يتنفذ، الخامات اللي اتصرفت فعلًا بتتحسب بقيمتها في المخزن، ووقت التشغيل بيتحسب بتكلفة الساعة لكل محطة عمل، والهالك بيتسجل. وتكلفة المنتج التام بتتجمع من التسجيلات دي، فتقدر تقارن التكلفة الفعلية بالمخططة."
    ]
   },
   {
    "p": [
     "Each workstation's hourly rate can include electricity, consumables, rent and labour, so overheads are part of the cost from the start.",
     "وتكلفة الساعة لكل محطة عمل ممكن تشمل الكهرباء والمستهلكات والإيجار والعمالة، فالمصاريف غير المباشرة بتدخل في التكلفة من الأول."
    ]
   },
   {
    "h2": [
     "Where to start",
     "تبدأ منين؟"
    ]
   },
   {
    "list": [
     [
      "List your products and the materials each one uses.",
      "Record scrap for a month to find its real rate.",
      "Add up monthly factory costs and working hours.",
      "Calculate one product by hand, as in the example above.",
      "Then move the calculation into a system so it updates itself."
     ],
     [
      "اكتب منتجاتك والخامات اللي بيستخدمها كل منتج.",
      "سجّل الهالك لمدة شهر عشان تعرف نسبته الحقيقية.",
      "اجمع مصاريف المصنع الشهرية وساعات التشغيل.",
      "احسب تكلفة منتج واحد بإيدك زي المثال اللي فوق.",
      "بعدها انقل الحساب لنظام عشان يتحدّث لوحده."
     ]
    ]
   }
  ],
  "category": "manufacturing",
  "cta": "factory",
  "pages": [
   "factory"
  ],
  "keys": [
   [
    "Material cost alone can hide a third of the real cost.",
    "Add scrap, direct labour and factory overheads.",
    "Review cost whenever material prices change."
   ],
   [
    "تكلفة الخامات لوحدها ممكن تخبّي تلت التكلفة الحقيقية.",
    "ضيف الهالك والعمالة المباشرة والمصاريف غير المباشرة.",
    "راجع التكلفة كل ما أسعار الخامات تتغير."
   ]
  ]
 },
 {
  "slug": "bill-of-materials",
  "published": "2026-12-02",
  "category": "manufacturing",
  "cta": "factory",
  "pages": [
   "factory"
  ],
  "title": [
   "",
   "قائمة المواد (BOM): أساس أي حساب تكلفة صح"
  ],
  "summary": [
   "",
   "قائمة المواد هي «وصفة» المنتج: الخامات والكميات والمراحل. لو مش مظبوطة، التكلفة والمشتريات والمخزون كلهم هيطلعوا غلط."
  ],
  "keys": [
   [],
   [
    "كل منتج ليه قائمة مواد بالكميات لوحدة أو لتشغيلة.",
    "ضيف الهالك المتوقع والعمليات ووقتها.",
    "حدّثها لما الوصفة أو الخامة أو المورد يتغير."
   ]
  ],
  "blocks": [
   {
    "p": [
     "",
     "قبل ما تسأل المنتج بيتكلف كام، لازم تعرف هو معمول من إيه بالظبط. ده دور قائمة المواد، أو ما يُعرف بـ BOM."
    ]
   },
   {
    "h2": [
     "",
     "قائمة المواد فيها إيه؟"
    ]
   },
   {
    "list": [
     [],
     [
      "الخامات والمكونات وكمية كل واحدة.",
      "وحدة القياس لكل خامة.",
      "الهالك المتوقع.",
      "العمليات، زي القص والخياطة والتجميع والتغليف، ومحطة العمل والوقت.",
      "المنتج والكمية اللي القائمة بتطلّعها."
     ]
    ]
   },
   {
    "h2": [
     "",
     "مثال: قائمة مواد مبسطة لعلبة شوكولاتة"
    ]
   },
   {
    "note": [
     "",
     "الأرقام هنا افتراضية للتوضيح، ومش من شركة حقيقية."
    ]
   },
   {
    "table": {
     "head": [
      [],
      [
       "الخامة",
       "الكمية لكل علبة",
       "ملاحظة"
      ]
     ],
     "rows": [
      [
       [],
       [
        "شوكولاتة خام",
        "250 جم",
        "بالوزن"
       ]
      ],
      [
       [],
       [
        "مكسرات",
        "50 جم",
        "بالوزن"
       ]
      ],
      [
       [],
       [
        "علبة كرتون",
        "1",
        "تغليف"
       ]
      ],
      [
       [],
       [
        "ورق تغليف",
        "1",
        "تغليف"
       ]
      ]
     ]
    }
   },
   {
    "p": [
     "",
     "ومعاها العمليات: تذويب، ثم تشكيل، ثم تبريد، ثم تغليف، ولكل عملية وقتها ومحطة العمل اللي بتتم عليها."
    ]
   },
   {
    "h2": [
     "",
     "قوائم متعددة المستويات"
    ]
   },
   {
    "p": [
     "",
     "لما المنتج بيتجمع من أجزاء بتتصنع عندك، زي فلتر فيه جسم وغطا وعنصر ترشيح، كل جزء بيبقى ليه قائمة مواد، والمنتج النهائي بيستخدم الأجزاء دي. كده تعرف تكلفة كل جزء وتخطط إنتاجه."
    ]
   },
   {
    "h2": [
     "",
     "أخطاء شائعة"
    ]
   },
   {
    "list": [
     [],
     [
      "كميات تقريبية من الذاكرة.",
      "نسيان التغليف والمستهلكات.",
      "عدم تحديث القائمة بعد تغيير المورد أو الوصفة.",
      "وحدات مختلفة بين الشراء والصرف من غير معامل تحويل."
     ]
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "في ERPNext، أوامر التشغيل بتصرف الخامات على أساس قائمة المواد، والتكلفة بتتحسب منها. وتقدر تحدّث تكلفة القائمة من آخر سعر شراء أو من قيمة المخزون، وتعرف احتياجك من الخامات لكل الأوامر المفتوحة."
    ]
   },
   {
    "link": [
     "",
     "اقرأ كمان: إزاي تحسب تكلفة المنتج الحقيقية في مصنعك؟"
    ],
    "to": "blog/product-cost"
   }
  ]
 },
 {
  "slug": "factory-scrap",
  "published": "2026-12-02",
  "category": "manufacturing",
  "cta": "factory",
  "pages": [
   "factory"
  ],
  "title": [
   "",
   "الهالك في المصنع: تسجله إزاي وتقلله منين؟"
  ],
  "summary": [
   "",
   "الهالك اللي مش بيتسجل بيضيع مرتين: مرة في الخامة، ومرة في التكلفة اللي بتسعّر عليها. دي طريقة بسيطة تعرف بيها حجمه وتبدأ تقلله."
  ],
  "keys": [
   [],
   [
    "فرّق بين الهالك الطبيعي والزيادة اللي محتاجة حل.",
    "سجّل الهالك بالكمية والسبب والمرحلة.",
    "ابدأ بأكبر سببين، غالبًا هما أغلب الهالك."
   ]
  ],
  "blocks": [
   {
    "p": [
     "",
     "مفيش مصنع من غير هالك. المشكلة مش في وجوده، المشكلة إنك ما تعرفش حجمه ولا سببه، فيفضل يزيد من غير ما حد ياخد باله."
    ]
   },
   {
    "h2": [
     "",
     "أنواع الهالك"
    ]
   },
   {
    "list": [
     [],
     [
      "هالك طبيعي متوقع من طبيعة الشغل، زي بواقي القص. ده بيدخل في التكلفة من الأول.",
      "وحدات مرفوضة في فحص الجودة.",
      "خامة تالفة في المخزن بسبب التخزين أو انتهاء الصلاحية.",
      "استهلاك زيادة عن قائمة المواد من غير سبب واضح."
     ]
    ]
   },
   {
    "h2": [
     "",
     "سجّل إيه بالظبط؟"
    ]
   },
   {
    "list": [
     [],
     [
      "الكمية: وزن أو عدد.",
      "السبب: ضبط ماكينة، عيب خامة، قص، خطأ تشغيل.",
      "المرحلة أو الماكينة اللي حصل فيها.",
      "أمر التشغيل والوردية."
     ]
    ]
   },
   {
    "h2": [
     "",
     "ابدأ بأكبر الأسباب"
    ]
   },
   {
    "p": [
     "",
     "بعد شهر من التسجيل، رتّب الأسباب من الأكبر للأصغر. غالبًا هتلاقي سببين أو تلاتة عاملين أغلب الهالك، ودول اللي تبدأ بيهم. الطريقة دي معروفة باسم تحليل باريتو."
    ]
   },
   {
    "note": [
     "",
     "الأرقام هنا افتراضية للتوضيح، ومش من شركة حقيقية."
    ]
   },
   {
    "table": {
     "head": [
      [],
      [
       "سبب الهالك",
       "الكمية (كجم)",
       "النسبة"
      ]
     ],
     "rows": [
      [
       [],
       [
        "ضبط الماكينة",
        "120",
        "40%"
       ]
      ],
      [
       [],
       [
        "عيب في الخامة",
        "90",
        "30%"
       ]
      ],
      [
       [],
       [
        "القص",
        "60",
        "20%"
       ]
      ],
      [
       [],
       [
        "أسباب أخرى",
        "30",
        "10%"
       ]
      ]
     ],
     "total": [
      [],
      [
       "الإجمالي",
       "300 كجم"
      ]
     ]
    }
   },
   {
    "p": [
     "",
     "في المثال ده، ضبط الماكينة وعيب الخامة عاملين 70% من الهالك. يعني تبدأ بإجراءات ضبط الماكينات، وفحص الخامة عند الاستلام."
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "في ERPNext بتحدد الهالك المتوقع في قائمة المواد، وبتسجل الهالك الفعلي والمرفوضات على أمر التشغيل وفحص الجودة، فالتكلفة بتشمل الهالك، وتقدر تقارن الفعلي بالمتوقع لكل منتج. وروتي بينبّهك لما نسبة الهالك في منتج تزيد عن معدلها، ويرتّب أكتر أسباب الرفض تكرارًا."
    ]
   }
  ]
 },
 {
  "slug": "reorder-point",
  "published": "2026-12-02",
  "category": "stock",
  "cta": "factory",
  "pages": [
   "factory",
   "trade"
  ],
  "title": [
   "",
   "حد إعادة الطلب: إمتى تطلب الخامة قبل ما تخلص؟"
  ],
  "summary": [
   "",
   "لو بتطلب الخامة لما تخلص، الإنتاج هيقف. ولو بتطلب كتير، فلوسك هتتحبس في المخزن. حد إعادة الطلب بيحل المشكلة دي بحسبة بسيطة."
  ],
  "keys": [
   [],
   [
    "حد إعادة الطلب = الاستهلاك اليومي × مدة التوريد + مخزون الأمان.",
    "مخزون الأمان بيحميك من تأخير المورد أو زيادة الاستهلاك.",
    "راجع الأرقام كل فترة، لأن الاستهلاك والموردين بيتغيروا."
   ]
  ],
  "blocks": [
   {
    "h2": [
     "",
     "يعني إيه حد إعادة الطلب؟"
    ]
   },
   {
    "p": [
     "",
     "هو الرصيد اللي لما الصنف يوصله، تطلب كمية جديدة، عشان توصلك قبل ما الرصيد يخلص."
    ]
   },
   {
    "h2": [
     "",
     "الحسبة بمثال"
    ]
   },
   {
    "note": [
     "",
     "الأرقام هنا افتراضية للتوضيح، ومش من شركة حقيقية."
    ]
   },
   {
    "table": {
     "head": [
      [],
      [
       "البند",
       "طريقة الحساب",
       "الكمية"
      ]
     ],
     "rows": [
      [
       [],
       [
        "الاستهلاك اليومي",
        "متوسط آخر 3 شهور",
        "50 كجم"
       ]
      ],
      [
       [],
       [
        "مدة التوريد",
        "من الطلب للوصول",
        "6 أيام"
       ]
      ],
      [
       [],
       [
        "الاستهلاك خلال مدة التوريد",
        "50 × 6",
        "300 كجم"
       ]
      ],
      [
       [],
       [
        "مخزون الأمان",
        "استهلاك يومين احتياطي",
        "100 كجم"
       ]
      ]
     ],
     "total": [
      [],
      [
       "حد إعادة الطلب",
       "400 كجم"
      ]
     ]
    }
   },
   {
    "p": [
     "",
     "يعني أول ما رصيد الخامة يوصل 400 كجم، تطلب. ولو المورد بيتأخر أحيانًا، أو الاستهلاك بيزيد في مواسم معينة، زوّد مخزون الأمان للأصناف دي."
    ]
   },
   {
    "h2": [
     "",
     "تطلب كام؟"
    ]
   },
   {
    "p": [
     "",
     "كمية الطلب بتعتمد على تكلفة الشحن، وخصومات الكمية، ومساحة المخزن، والسيولة. فيه طريقة معروفة اسمها الكمية الاقتصادية للطلب (EOQ) بتوازن بين تكلفة الطلب وتكلفة التخزين. وفي البداية ممكن تطلب كمية تكفي شهر، وتعدّل بعد كده."
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "في ERPNext بتحدد حد إعادة الطلب وكميته لكل صنف في كل مخزن، والنظام يعمل طلب شراء تلقائي لما الرصيد المتوقع يوصل للحد. والرصيد المتوقع بيحسب الموجود والمطلوب من الموردين والمحجوز للأوامر. وروتي بيقترح حد إعادة الطلب والكمية من تاريخ الاستهلاك، ويوضح الحسبة، والقرار لفريقك."
    ]
   }
  ]
 },
 {
  "slug": "stock-count-differences",
  "published": "2026-12-02",
  "category": "stock",
  "cta": "trade",
  "pages": [
   "trade",
   "factory"
  ],
  "title": [
   "",
   "إزاي تقلل فروق الجرد في المخزن؟"
  ],
  "summary": [
   "",
   "فروق الجرد مش دايمًا سرقة. غالبًا السبب حركة ما اتسجلتش أو اتسجلت غلط. دي أشهر الأسباب، وخطوات عملية تقللها."
  ],
  "keys": [
   [],
   [
    "سجّل كل حركة في وقتها: استلام وصرف وتحويل ومرتجع.",
    "جرد أصناف قليلة كل أسبوع أسهل من جرد شامل مرة في السنة.",
    "حدد مسؤول واضح لكل مخزن."
   ]
  ],
  "blocks": [
   {
    "h2": [
     "",
     "أشهر أسباب فروق الجرد"
    ]
   },
   {
    "list": [
     [],
     [
      "صرف من المخزن من غير إذن صرف.",
      "استلام بضاعة بكمية الفاتورة، مش بالكمية اللي اتعدّت فعلًا.",
      "تحويل بين مخزنين اتسجل في ناحية واحدة بس.",
      "وحدات قياس مختلفة: الشراء بالكرتونة والصرف بالقطعة.",
      "صنف واحد متسجل بأكتر من كود.",
      "هالك أو تالف ما اتسجلش."
     ]
    ]
   },
   {
    "h2": [
     "",
     "خطوات تقلل الفروق"
    ]
   },
   {
    "ol": [
     [],
     [
      "اربط كل حركة بمستند: إذن استلام، أو إذن صرف، أو تحويل.",
      "استلم بالكمية الفعلية بعد العد، مش بكمية الفاتورة.",
      "وحّد أكواد الأصناف ووحدات القياس ومعاملات التحويل بينها.",
      "اعمل جرد دوري: كل أسبوع عدّ مجموعة أصناف، وابدأ بالأغلى والأسرع حركة.",
      "سجّل التالف والهالك بسبب واضح.",
      "راجع كل فرق واعرف سببه قبل ما تعدّل الرصيد."
     ]
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "في نظام زي ERPNext، كل حركة مخزنية بتتسجل بمستند، وبيبقى ليك سجل كامل لكل صنف في كل مخزن: مين حرّك إيه وإمتى. ولما تعمل جرد، النظام بيقارن الكمية اللي اتعدّت بالرصيد، ويسجل الفرق بقيد تسوية، فتعرف قيمته كمان. وروتي بيقترح جدول جرد دوري يركّز على الأصناف الأهم قيمةً وحركةً."
    ]
   },
   {
    "note": [
     "",
     "الجرد الدوري (Cycle Counting) طريقة معروفة: بدل ما توقف الشغل يوم كامل، بتعدّ جزء صغير من الأصناف بانتظام."
    ]
   }
  ]
 },
 {
  "slug": "dead-stock",
  "published": "2026-12-02",
  "category": "stock",
  "cta": "trade",
  "pages": [
   "trade"
  ],
  "title": [
   "",
   "المخزون الراكد: بيكلفك كام وتتصرف فيه إزاي؟"
  ],
  "summary": [
   "",
   "البضاعة الراكدة مش مجرد كراتين في المخزن. دي فلوس محبوسة، ومكان مشغول، وقيمة بتقل مع الوقت. اعرف إزاي تكتشفها بدري وتتصرف فيها."
  ],
  "keys": [
   [],
   [
    "الصنف الراكد: صنف ما خرجش منه حاجة لفترة طويلة، زي 90 يوم.",
    "تكلفة التخزين الحقيقية أكبر من إيجار المخزن.",
    "اتصرف بدري: نقل لفرع تاني، أو خصم مدروس، أو إرجاع للمورد."
   ]
  ],
  "blocks": [
   {
    "h2": [
     "",
     "إزاي تعرف الراكد؟"
    ]
   },
   {
    "p": [
     "",
     "الصنف اللي ما خرجش منه حاجة من 90 يوم، أو أي مدة تناسب نشاطك، يعتبر راكد. وفيه أصناف بتتحرك بس ببطء شديد، يعني رصيدها يكفي شهور كتير. تقرير عمر المخزون بيبيّن الاتنين."
    ]
   },
   {
    "h2": [
     "",
     "بيكلفك كام؟"
    ]
   },
   {
    "list": [
     [],
     [
      "فلوس محبوسة كان ممكن تشتري بيها صنف بيتباع.",
      "مكان في المخزن ومصاريف تخزين وتأمين.",
      "قيمة بتقل مع الوقت بسبب الموضة أو التقادم أو الصلاحية.",
      "وقت في الجرد والتحريك."
     ]
    ]
   },
   {
    "note": [
     "",
     "الأرقام هنا افتراضية للتوضيح، ومش من شركة حقيقية."
    ]
   },
   {
    "p": [
     "",
     "مثال: لو عندك بضاعة راكدة بـ 200 ألف جنيه، والمبلغ ده كان ممكن يلف في بضاعة بتتباع كل شهرين بهامش 15%، يبقى الفرصة اللي بتضيع في السنة حوالي 180 ألف جنيه (200 ألف × 15% × 6 مرات)."
    ]
   },
   {
    "h2": [
     "",
     "تتصرف إزاي؟"
    ]
   },
   {
    "ol": [
     [],
     [
      "انقله لفرع أو مخزن بيتباع فيه.",
      "اعمل عرض أو خصم في حدود سياسة المكسب.",
      "اعرض على المورد إرجاع أو استبدال.",
      "جمّعه في عروض مع أصناف بتتباع.",
      "لو قيمته قلّت فعلًا، سجّلها، وخد بالك في الطلب الجاي."
     ]
    ]
   },
   {
    "h2": [
     "",
     "امنعه من الأول"
    ]
   },
   {
    "p": [
     "",
     "اطلب على أساس الاستهلاك الفعلي، مش التوقعات بس. وحدد حد أقصى لمخزون كل صنف، وراجع الأصناف الجديدة بعد أول شهرين."
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "ERPNext فيه تقرير بعمر المخزون ورصيد كل صنف في كل مخزن. وروتي بيطلّع الأصناف الراكدة بقيمتها، ويقترح تصرف في حدود سياسة الخصم والمكسب، ويقترح نقل الصنف لمخزن بيتباع فيه بدل ما تشتري تاني."
    ]
   }
  ]
 },
 {
  "slug": "collect-receivables",
  "published": "2026-12-02",
  "category": "sales",
  "cta": "trade",
  "pages": [
   "trade"
  ],
  "title": [
   "",
   "إزاي تتابع ديون العملاء وتحصّل أسرع؟"
  ],
  "summary": [
   "",
   "البيع من غير تحصيل مش مكسب. دي طريقة عملية تعرف بيها مين عليه فلوس، وتحدد تبدأ بمين، وتقلل التأخير من الأول."
  ],
  "keys": [
   [],
   [
    "قسّم الديون حسب عمرها: 0–30 و31–60 و61–90 وأكتر من 90 يوم.",
    "حدد حد ائتمان لكل عميل، ووقّف البيع الآجل لما يتعداه.",
    "ابدأ بالعملاء الأعلى قيمة والأقدم تأخيرًا."
   ]
  ],
  "blocks": [
   {
    "h2": [
     "",
     "1. اعرف عمر كل دين"
    ]
   },
   {
    "p": [
     "",
     "تقرير أعمار الديون بيوزّع فلوس كل عميل حسب مدة تأخيرها. الدين اللي عدّى 90 يوم أصعب في التحصيل من اللي لسه في الشهر الأول، فلازم يبقى عليه أولوية."
    ]
   },
   {
    "note": [
     "",
     "الأرقام هنا افتراضية للتوضيح، ومش من شركة حقيقية."
    ]
   },
   {
    "table": {
     "head": [
      [],
      [
       "الفترة",
       "عدد العملاء",
       "المبلغ (جنيه)"
      ]
     ],
     "rows": [
      [
       [],
       [
        "0–30 يوم",
        "12",
        "180,000"
       ]
      ],
      [
       [],
       [
        "31–60 يوم",
        "7",
        "95,000"
       ]
      ],
      [
       [],
       [
        "61–90 يوم",
        "4",
        "60,000"
       ]
      ],
      [
       [],
       [
        "أكتر من 90 يوم",
        "3",
        "45,000"
       ]
      ]
     ],
     "total": [
      [],
      [
       "الإجمالي",
       "380,000"
      ]
     ]
    }
   },
   {
    "h2": [
     "",
     "2. حدد حد ائتمان وشروط دفع"
    ]
   },
   {
    "p": [
     "",
     "لكل عميل حد أقصى للبيع الآجل، ومدة سداد واضحة متفق عليها من الأول. ولما العميل يتعدى الحد، البيع الآجل يقف لحد ما يسدد أو يوافق مدير."
    ]
   },
   {
    "h2": [
     "",
     "3. ابعت كشف حساب بانتظام"
    ]
   },
   {
    "p": [
     "",
     "كشف الحساب الشهري بيقفل باب الخلاف على الأرقام، وبيفكّر العميل بالمتأخر من غير إحراج."
    ]
   },
   {
    "h2": [
     "",
     "4. رتّب أولويات التحصيل"
    ]
   },
   {
    "p": [
     "",
     "مش كل العملاء بنفس الأهمية. ابدأ بالمبالغ الكبيرة المتأخرة، وبعدها العملاء اللي تأخيرهم بقى أكتر من عادتهم."
    ]
   },
   {
    "h2": [
     "",
     "5. خلّي المندوب مسؤول عن التحصيل"
    ]
   },
   {
    "p": [
     "",
     "لما المندوب يتقاس على التحصيل، مش البيع بس، هيركّز على العملاء اللي بيدفعوا."
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "ERPNext بيطلّع تقرير أعمار الديون وكشف حساب لكل عميل، ويقدر يبعت كشوف الحسابات بالإيميل بشكل دوري، ويوقف البيع الآجل لما العميل يتعدى حد الائتمان. وروتي بيرتّب العملاء حسب أولوية التحصيل، من قيمة الدين ومدة التأخير وسلوك العميل في السداد."
    ]
   }
  ]
 },
 {
  "slug": "pricing-discounts",
  "published": "2026-12-02",
  "category": "sales",
  "cta": "trade",
  "pages": [
   "trade"
  ],
  "title": [
   "",
   "التسعير في شركات التوزيع: أسعار وخصومات من غير فوضى"
  ],
  "summary": [
   "",
   "لما كل مندوب يبيع بسعر شكل، المكسب بيضيع من غير ما تحس. دي طريقة تنظّم بيها الأسعار والخصومات، وتعرف الخصم بيكلفك كام فعلًا."
  ],
  "keys": [
   [],
   [
    "قائمة أسعار لكل فئة عملاء: جملة وتجزئة وموزعين.",
    "قواعد خصم مكتوبة حسب الكمية أو العميل، مش حسب المزاج.",
    "حد أقصى للخصم على كل صنف، وأي استثناء بموافقة."
   ]
  ],
  "blocks": [
   {
    "h2": [
     "",
     "ليه الخصم بيضيّع المكسب؟"
    ]
   },
   {
    "note": [
     "",
     "الأرقام هنا افتراضية للتوضيح، ومش من شركة حقيقية."
    ]
   },
   {
    "p": [
     "",
     "لو هامش مكسبك 20%، خصم 5% زيادة بياخد ربع المكسب. صنف سعره 100 جنيه وتكلفته 80، مكسبه 20 جنيه. بعد خصم 5 جنيه، المكسب بقى 15. وعشان ترجع لنفس المكسب الكلي، لازم تبيع أكتر بحوالي الثلث."
    ]
   },
   {
    "h2": [
     "",
     "نظّم الأسعار"
    ]
   },
   {
    "ol": [
     [],
     [
      "قائمة أسعار أساسية لكل فئة عملاء.",
      "قواعد خصم بالكمية: مثلًا 2% من 50 كرتونة، و4% من 100.",
      "خصومات خاصة لعملاء معينين بقرار مكتوب ولمدة محددة.",
      "حد أقصى للخصم على كل صنف، ومحدش يتعداه من غير موافقة.",
      "راجع المكسب بعد الخصم لكل مندوب كل شهر."
     ]
    ]
   },
   {
    "h2": [
     "",
     "في النظام"
    ]
   },
   {
    "p": [
     "",
     "في ERPNext بتعمل قوائم أسعار لكل فئة عملاء أو منطقة، وقواعد تسعير بتطبّق الخصم تلقائي حسب الكمية أو العميل، وتحدد حد أقصى للخصم على الصنف. وروتي بينبّهك لما يكون فيه بيع تحت قائمة الأسعار أو تحت هامش المكسب المحدد، لكل مندوب."
    ]
   }
  ]
 }
]
};
