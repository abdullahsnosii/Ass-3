// answer 1
// الـ Event Loop هو آلية بتخلي Node.js ينفذ عمليات كتير في نفس الوقت رغم إنه single-threaded (خيط تنفيذ واحد بس)
// بيراقب باستمرار: لو الـ Call Stack فاضية، بياخد أول مهمة جاهزة من قائمة الانتظار وينفذها
// بفضله، عمليات بطيئة (زي قراءة ملف أو طلب إنترنت) متوقفش باقي الكود، بتشتغل في الخلفية وترجع لما تخلص

//ex

// console.log("1");
// setTimeout(() => {
//   console.log("2");
// }, 0);
// console.log("3");
// 1,3,2





// answer 2
// Libuv هي مكتبة (library) مكتوبة بلغة C، وهي "المحرك" اللي بيشغل الـ Event Loop فعليًا من جوه Node.js
// هي المسؤولة عن التعامل مع العمليات غير المتزامنة (async) زي: قراءة/كتابة الملفات، الشبكة، والـ Timers
// كمان هي اللي بتدير الـ Thread Pool (مجموعة الخيوط الإضافية) اللي بتنفذ عليها بعض العمليات الثقيلة

//ex

// const fs = require("fs");
// fs.readFile("./data.txt", "utf-8", (err, data) => {
//   console.log("File read using Libuv under the hood");
// });
// عملية readFile دي بتتنفذ فعليًا بواسطة Libuv في الخلفية، من غير ما توقف باقي الكود


// answer 3:
// Node.js بيستخدم نظام غير متزامن (non-blocking) قائم على الـ Callbacks والـ Event Loop
// لما تيجي عملية async (زي قراءة ملف)، Node.js بيبعتها لـ Libuv تشتغل عليها في الخلفية (ممكن عن طريق Thread Pool)
// وبعدين لما العملية تخلص، الـ callback بتاعها بتتحط في قائمة الانتظار (Callback Queue)
// الـ Event Loop بيراقب الـ Call Stack، ولما تفضى، بياخد الـ callback من القائمة وينفذه

//ex

// console.log("Start");
// setTimeout(() => {
//   console.log("Async operation done");
// }, 1000);
// console.log("End");



// answer 4
// Call Stack: المكان اللي بينفذ فيه الكود المتزامن (sync) خطوة بخطوة، زي "كومة" بتتراكم وتترفع
// Event Queue (Callback Queue): قائمة انتظار للـ callbacks الجاهزة للتنفيذ بعد ما عملياتها الأصلية (async) تخلص
// Event Loop: هو "الحلقة" اللي بتراقب الاتنين، ولو الـ Call Stack فاضية، بتاخد أول callback من الـ Queue وتحطها في الـ Stack عشان تتنفذ

//ex

// function first() {
//   console.log("first");
// }
// function second() {
//   console.log("second");
// }
// first();

// answer 5
// الـ Thread Pool هي مجموعة من الخيوط (threads) الإضافية اللي بتديرها Libuv، بتستخدم للعمليات الثقيلة زي:
// قراءة/كتابة الملفات، بعض عمليات الـ crypto، والـ DNS lookups
// الحجم الافتراضي (default) للـ Thread Pool هو 4 threads

//ex

// const fs = require("fs");
// console.log("Thread pool size can be increased for heavy file operations");