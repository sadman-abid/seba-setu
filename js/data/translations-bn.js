/* Seba Setu — Bengali display strings
   Each line is English|Bengali. The left-hand side must match the source UI text.
   Add a complete sentence for natural Bengali rather than translating word by word.
   Never add real patient data or prescriptions to this dictionary. */
(function (global) {
const pairs=`
Seba Setu|সেবা সেতু
Sebu|সেবু
Workspace|কর্মক্ষেত্র
Overview|সারসংক্ষেপ
Find doctors|চিকিৎসক খুঁজুন
Find a doctor|চিকিৎসক খুঁজুন
Hospitals|হাসপাতাল
Medicines|ওষুধ
Report interpreter|রিপোর্ট বিশ্লেষণ
Personal health|ব্যক্তিগত স্বাস্থ্য
Health records|স্বাস্থ্য রেকর্ড
Medication tracking|ওষুধ ব্যবস্থাপনা
Medication Tracking|ওষুধ ব্যবস্থাপনা
Recovery plan|সুস্থতার পরিকল্পনা
Health journey|স্বাস্থ্যযাত্রা
Community|কমিউনিটি
Blood bank|রক্তব্যাংক
Find nearby pharmacy|নিকটস্থ ফার্মেসি খুঁজুন
Emergency|জরুরি সেবা
Support|সহায়তা
Privacy policy|গোপনীয়তা নীতি
Terms and conditions|শর্তাবলি
Terms & conditions|শর্তাবলি
Portals|পোর্টাল
Doctor portal|চিকিৎসক পোর্টাল
Hospital portal|হাসপাতাল পোর্টাল
Home|হোম
Doctors|চিকিৎসক
Meds|ওষুধ
More|আরও
Navigation|নেভিগেশন
Log out|লগ আউট
Demo workspace|নমুনা কর্মক্ষেত্র
Sample data · Not a live healthcare service.|নমুনা তথ্য · সরাসরি স্বাস্থ্যসেবা নয়।
My profile|আমার প্রোফাইল
Primary Patient|প্রধান রোগী
Patient|রোগী
Doctor|চিকিৎসক
Doctor dashboard|চিকিৎসক ড্যাশবোর্ড
Hospital management|হাসপাতাল ব্যবস্থাপনা
Appearance|চেহারা ও রং
Notifications|বিজ্ঞপ্তি
Mark all as read|সব পড়া হয়েছে চিহ্নিত করুন
Search doctors, hospitals, medicines...|চিকিৎসক, হাসপাতাল ও ওষুধ খুঁজুন...
Good morning|শুভ সকাল
Good afternoon|শুভ অপরাহ্ণ
Good evening|শুভ সন্ধ্যা
Healthcare services in Bangladesh|বাংলাদেশে স্বাস্থ্যসেবা
Manage your healthcare.|আপনার স্বাস্থ্যসেবা পরিচালনা করুন।
Find doctors, manage appointments and keep medical records in one place.|চিকিৎসক খুঁজুন, অ্যাপয়েন্টমেন্ট ও স্বাস্থ্য রেকর্ড এক জায়গায় রাখুন।
Doctors and hospitals|চিকিৎসক ও হাসপাতাল
Compare specialists, fees and hospital capacity.|বিশেষজ্ঞ, ফি ও হাসপাতালের সক্ষমতা তুলনা করুন।
Track your queue and share reports before a visit.|সিরিয়াল দেখুন ও সাক্ষাতের আগে রিপোর্ট শেয়ার করুন।
Manage prescriptions, recovery plans and medical records.|প্রেসক্রিপশন, সুস্থতার পরিকল্পনা ও স্বাস্থ্য রেকর্ড পরিচালনা করুন।
Choose an account|অ্যাকাউন্ট নির্বাচন করুন
Sign in, create an account or explore the demo.|সাইন ইন করুন, অ্যাকাউন্ট তৈরি করুন অথবা নমুনা দেখুন।
Patient account|রোগীর অ্যাকাউন্ট
Doctor account|চিকিৎসকের অ্যাকাউন্ট
Appointments, medicines and health records.|অ্যাপয়েন্টমেন্ট, ওষুধ ও স্বাস্থ্য রেকর্ড।
Patient queues, shared records and prescriptions.|রোগীর সিরিয়াল, শেয়ার করা রেকর্ড ও প্রেসক্রিপশন।
About this demo|নমুনা সম্পর্কে
This is a frontend prototype. Accounts and records are simulated and stored in this browser.|এটি একটি ফ্রন্টএন্ড প্রোটোটাইপ। নমুনা অ্যাকাউন্ট ও রেকর্ড এই ব্রাউজারেই সংরক্ষিত।
Sign in|সাইন ইন
Create account|অ্যাকাউন্ট তৈরি করুন
Email or phone|ইমেইল বা ফোন
Email|ইমেইল
Password|পাসওয়ার্ড
Enter your password|পাসওয়ার্ড লিখুন
Confirm password|পাসওয়ার্ড নিশ্চিত করুন
Full name|পূর্ণ নাম
Phone number|ফোন নম্বর
Date of birth|জন্মতারিখ
Gender|লিঙ্গ
Male|পুরুষ
Female|নারী
Other|অন্যান্য
Select gender|লিঙ্গ নির্বাচন করুন
Explore patient demo|রোগীর নমুনা দেখুন
Explore doctor demo|চিকিৎসকের নমুনা দেখুন
Patient access|রোগীর প্রবেশাধিকার
Doctor access|চিকিৎসকের প্রবেশাধিকার
Back|ফিরে যান
Appointments|অ্যাপয়েন্টমেন্ট
Booked consultations|বুক করা পরামর্শ
Saved reports|সংরক্ষিত রিপোর্ট
Uploaded documents|আপলোড করা নথি
Medicines tracked|নজরদারিতে ওষুধ
Daily reminders|দৈনিক স্মরণিকা
Find healthcare services|স্বাস্থ্যসেবা খুঁজুন
Compare consultation fees and hospital services.|পরামর্শ ফি ও হাসপাতালের সেবা তুলনা করুন।
Browse doctors|চিকিৎসক দেখুন
Find hospitals|হাসপাতাল খুঁজুন
Healthcare services|স্বাস্থ্যসেবা
Compare specialists & book|বিশেষজ্ঞ তুলনা ও বুকিং
Understand a report|রিপোর্ট বুঝুন
Upload & analyse reports|রিপোর্ট আপলোড ও বিশ্লেষণ
Find hospital beds|হাসপাতালের শয্যা খুঁজুন
Check ICU & condition match|আইসিইউ ও উপযুক্ত সেবা যাচাই
Quantities & daily doses|পরিমাণ ও দৈনিক ডোজ
After-discharge care|ছাড়পত্রের পর যত্ন
Dhaka donor & bank lookup|ঢাকার রক্তদাতা ও ব্যাংক খুঁজুন
Check pricing & availability|মূল্য ও প্রাপ্যতা যাচাই
Find care by symptoms, location & budget|সমস্যা, এলাকা ও বাজেট অনুযায়ী সেবা
Medicine reminders|ওষুধের স্মরণিকা
Track all|সব দেখুন
Health overview|স্বাস্থ্যের সারসংক্ষেপ
Recent reports|সাম্প্রতিক রিপোর্ট
Upload|আপলোড
Preview|প্রিভিউ
Emergency · 999|জরুরি · ৯৯৯
Care Directory|সেবা নির্দেশিকা
Hospital Directory|হাসপাতাল নির্দেশিকা
Hospital Finder|হাসপাতাল অনুসন্ধান
Pharmacy Finder|ফার্মেসি অনুসন্ধান
Search doctor, speciality, or hospital|চিকিৎসক, বিশেষত্ব বা হাসপাতাল খুঁজুন
Search hospital or facility|হাসপাতাল বা সুবিধা খুঁজুন
Search pharmacy or medicine|ফার্মেসি বা ওষুধ খুঁজুন
Search brand, generic, strength, pharma...|ব্র্যান্ড, জেনেরিক, মাত্রা বা প্রস্তুতকারক খুঁজুন...
Location|অবস্থান
Area|এলাকা
Speciality|বিশেষত্ব
Specialisation|বিশেষায়ন
Fee|ফি
Consultation fee|পরামর্শ ফি
Availability|প্রাপ্যতা
Sort by|সাজান
All|সব
All locations|সব এলাকা
All specialities|সব বিশেষত্ব
All specialisations|সব বিশেষায়ন
All facilities|সব সুবিধা
All fees|সব ফি
All types|সব ধরন
Any availability|যেকোনো সময়
All availability|সব প্রাপ্যতা
All forms|সব ধরন
All hours|সব সময়
All medicines|সব ওষুধ
All groups|সব গ্রুপ
Any date|যেকোনো তারিখ
Recommended|প্রস্তাবিত
Today|আজ
Tomorrow|আগামীকাল
Weekend|সপ্তাহান্তে
In-person|সরাসরি
Online|অনলাইন
Experience|অভিজ্ঞতা
Rating|রেটিং
Cardiologist|হৃদরোগ বিশেষজ্ঞ
Medicine Specialist|মেডিসিন বিশেষজ্ঞ
Dermatologist|চর্মরোগ বিশেষজ্ঞ
Neurologist|স্নায়ুরোগ বিশেষজ্ঞ
Gynaecologist|স্ত্রীরোগ বিশেষজ্ঞ
Paediatrician|শিশুরোগ বিশেষজ্ঞ
Cardiology|হৃদরোগ
Medicine|মেডিসিন
Dermatology|চর্মরোগ
Neurology|স্নায়ুরোগ
Gynaecology|স্ত্রীরোগ
Paediatrics|শিশুরোগ
Dhanmondi|ধানমন্ডি
Panthapath|পান্থপথ
Gulshan|গুলশান
Bashundhara|বসুন্ধরা
Dhaka|ঢাকা
Find a suitable doctor|উপযুক্ত চিকিৎসক খুঁজুন
Compare doctors|চিকিৎসক তুলনা করুন
Compare hospitals|হাসপাতাল তুলনা করুন
Compare medicines|ওষুধ তুলনা করুন
View & book|দেখুন ও বুক করুন
View hospital|হাসপাতাল দেখুন
Book|বুক করুন
Book appointment|অ্যাপয়েন্টমেন্ট বুক করুন
Book a doctor|চিকিৎসক বুক করুন
Patient profile|রোগীর প্রোফাইল
Consultation type|পরামর্শের ধরন
Available date|উপলব্ধ তারিখ
Available slot|উপলব্ধ সময়
Confirm booking|বুকিং নিশ্চিত করুন
Booking confirmed|বুকিং নিশ্চিত হয়েছে
Attach saved report|সংরক্ষিত রিপোর্ট যুক্ত করুন
Cancel Appointment|অ্যাপয়েন্টমেন্ট বাতিল
Cancel|বাতিল
Close|বন্ধ করুন
Clear|মুছুন
Select|নির্বাচন করুন
Details|বিস্তারিত
Status|অবস্থা
Waiting|অপেক্ষমাণ
Completed|সম্পন্ন
Cancelled|বাতিল
Available|উপলব্ধ
Available / Total|উপলব্ধ / মোট
No appointments yet|এখনো কোনো অ্যাপয়েন্টমেন্ট নেই
No appointments match this status|এই অবস্থায় কোনো অ্যাপয়েন্টমেন্ট নেই
No doctors match these filters|এই ফিল্টারে কোনো চিকিৎসক নেই
No hospitals match these filters|এই ফিল্টারে কোনো হাসপাতাল নেই
No matching medicines|উপযুক্ত ওষুধ নেই
No matching pharmacies|উপযুক্ত ফার্মেসি নেই
General beds|সাধারণ শয্যা
Intensive care|নিবিড় পরিচর্যা
Cardiac care|হৃদরোগ পরিচর্যা
Select medical need|চিকিৎসার প্রয়োজন নির্বাচন করুন
Facility requirement|সুবিধার প্রয়োজন
Hospital capacity comparison|হাসপাতালের ধারণক্ষমতা তুলনা
Hospital|হাসপাতাল
Emergency capability|জরুরি সেবার সক্ষমতা
Emergency hotline|জরুরি হটলাইন
Hotline|হটলাইন
Brand|ব্র্যান্ড
Generic|জেনেরিক
Manufacturer|প্রস্তুতকারক
Strength|মাত্রা
Form|ধরন
Dosage form|ওষুধের ধরন
Medicine catalogue|ওষুধের তালিকা
Medicine comparison|ওষুধ তুলনা
Medicine availability|ওষুধের প্রাপ্যতা
In stock|মজুত আছে
Limited|সীমিত
Out of stock|মজুত নেই
Find in Pharmacies|ফার্মেসিতে খুঁজুন
Opening hours|খোলার সময়
Open 24 Hours|২৪ ঘণ্টা খোলা
Use my location|আমার অবস্থান ব্যবহার করুন
Clear location|অবস্থান মুছুন
Open nearby pharmacies on map|ম্যাপে নিকটস্থ ফার্মেসি দেখুন
Allow location access or search demo pharmacies by area, hours and medicine stock.|অবস্থানের অনুমতি দিন অথবা এলাকা, সময় ও মজুত অনুযায়ী নমুনা ফার্মেসি খুঁজুন।
Location detected. Open the map for real nearby pharmacies. Demo entries are ordered by approximate area distance.|অবস্থান পাওয়া গেছে। আসল নিকটস্থ ফার্মেসির জন্য ম্যাপ খুলুন। নমুনা তালিকা আনুমানিক দূরত্ব অনুযায়ী সাজানো।
Location access denied or unavailable. You can still search by area.|অবস্থানের অনুমতি পাওয়া যায়নি। এলাকা অনুযায়ী খুঁজতে পারবেন।
Location is unavailable on this browser. Search manually by area.|এই ব্রাউজারে অবস্থান পাওয়া যাচ্ছে না। এলাকা দিয়ে খুঁজুন।
Requesting location permission…|অবস্থানের অনুমতি চাওয়া হচ্ছে…
Approximate area distance (demo)|আনুমানিক এলাকার দূরত্ব (নমুনা)
Report interpreter|রিপোর্ট বিশ্লেষণ
Medical Reports|মেডিকেল রিপোর্ট
Medical reports|মেডিকেল রিপোর্ট
Blood report|রক্ত পরীক্ষা
Prescription|প্রেসক্রিপশন
Prescriptions|প্রেসক্রিপশন
Document category|নথির বিভাগ
Filter by type|ধরন অনুযায়ী বাছাই
Open report|রিপোর্ট খুলুন
Preview report|রিপোর্ট প্রিভিউ
Finding|ফলাফল
Observed|পর্যবেক্ষিত
Reference|রেফারেন্স
Normal|স্বাভাবিক
Borderline|সীমান্তবর্তী
Elevated|বেশি
Portable Medical Records|বহনযোগ্য স্বাস্থ্য রেকর্ড
Share with Doctor|চিকিৎসকের সাথে শেয়ার করুন
Consultations|পরামর্শ
Previous Medications|পূর্বের ওষুধ
Medical Events|স্বাস্থ্যসংক্রান্ত ঘটনা
Clinical summary|ক্লিনিক্যাল সারসংক্ষেপ
Add medicine|ওষুধ যোগ করুন
Add medicine to schedule|সময়সূচিতে ওষুধ যোগ করুন
Medicine name|ওষুধের নাম
Available qty|প্রাপ্য পরিমাণ
Dosage|ডোজ
Frequency|গ্রহণের হার
Instructions|নির্দেশনা
Reminder slot|স্মরণিকার সময়
Save medicine|ওষুধ সংরক্ষণ
Low stock|মজুত কম
Morning|সকাল
Afternoon|দুপুর
Evening|সন্ধ্যা
Night|রাত
Done|সম্পন্ন
Pending|অপেক্ষমাণ
Track|নজর রাখুন
Upload prescription (Demo)|প্রেসক্রিপশন আপলোড (নমুনা)
Upload prescription (Simulated)|প্রেসক্রিপশন আপলোড (সিমুলেশন)
Post-Discharge Care|ছাড়পত্রের পর যত্ন
Add task|কাজ যোগ করুন
Custom recovery task|নিজস্ব সুস্থতার কাজ
Mark Completed|সম্পন্ন চিহ্নিত করুন
Upload discharge summary|ছাড়পত্র আপলোড
Care Coordination|সেবা সমন্বয়
Care journey|সেবাযাত্রা
Find a suitable doctor|উপযুক্ত চিকিৎসক খুঁজুন
Check hospital facilities|হাসপাতালের সুবিধা যাচাই
Book appointment & queue tracking|অ্যাপয়েন্টমেন্ট ও সিরিয়াল ট্র্যাকিং
Upload & preview medical reports|রিপোর্ট আপলোড ও প্রিভিউ
Doctor consultation & prescription|চিকিৎসকের পরামর্শ ও প্রেসক্রিপশন
Track prescribed medicines & quantities|প্রেসক্রাইব করা ওষুধ ও পরিমাণ দেখুন
Maintain personal health history|ব্যক্তিগত স্বাস্থ্য ইতিহাস রাখুন
Blood bank and donors|রক্তব্যাংক ও রক্তদাতা
Find Blood & Donors|রক্ত ও রক্তদাতা খুঁজুন
Become a Donor & Request Blood|রক্তদাতা হোন ও রক্তের আবেদন করুন
Blood group|রক্তের গ্রুপ
Blood group needed|প্রয়োজনীয় রক্তের গ্রুপ
Required units|প্রয়োজনীয় ইউনিট
Urgency|জরুরিতা
Last donation date|শেষ রক্তদানের তারিখ
Register as donor|রক্তদাতা হিসেবে নিবন্ধন
Register demonstration donor|নমুনা রক্তদাতা নিবন্ধন
Submit blood request (Demo)|রক্তের আবেদন (নমুনা)
Contact donor (Demo)|রক্তদাতার সাথে যোগাযোগ (নমুনা)
No matching blood banks|উপযুক্ত রক্তব্যাংক নেই
No matching demonstration donors|উপযুক্ত নমুনা রক্তদাতা নেই
Emergency Assistance|জরুরি সহায়তা
Emergency assistance|জরুরি সহায়তা
Need immediate help?|জরুরি সাহায্য প্রয়োজন?
Simulate 999 call|৯৯৯ কলের সিমুলেশন
Simulate call|কলের সিমুলেশন
Nearby ER hospitals|নিকটস্থ জরুরি হাসপাতাল
Request blood urgently|জরুরি রক্তের আবেদন
Hospital ER|হাসপাতালের জরুরি বিভাগ
Emergency contact & medical card|জরুরি যোগাযোগ ও মেডিকেল কার্ড
Sebu · Care Assistant|সেবু · স্বাস্থ্যসেবা সহকারী
About Sebu|সেবু সম্পর্কে
Tell Sebu your health problem, location and consultation budget. Get matched demo doctors and hospitals.|সেবুকে আপনার স্বাস্থ্য সমস্যা, এলাকা ও পরামর্শ ফি-এর বাজেট জানান। নমুনা চিকিৎসক ও হাসপাতাল খুঁজে নিন।
Sebu matches your needs to the sample directory, not a diagnosis or live medical recommendation. Hospital treatment costs are not available.|সেবু নমুনা তালিকার সঙ্গে আপনার প্রয়োজন মেলায়; এটি রোগ নির্ণয় বা সরাসরি চিকিৎসা পরামর্শ নয়। হাসপাতালের চিকিৎসা খরচের তথ্য নেই।
Care matching · Demo|সেবা অনুসন্ধান · নমুনা
Symptoms, location, budget...|উপসর্গ, এলাকা, বাজেট...
e.g. Fever, Panthapath, ৳1,000|যেমন জ্বর, পান্থপথ, ৳১,০০০
Hello! I’m Sebu. Tell me your symptoms, preferred location and consultation budget in taka.|আমি সেবু। আপনার উপসর্গ, পছন্দের এলাকা ও পরামর্শ ফি-এর বাজেট জানান।
Send|পাঠান
Ask|জিজ্ঞাসা করুন
Sample questions|নমুনা প্রশ্ন
Booking appointments|অ্যাপয়েন্টমেন্ট বুকিং
Finding hospitals|হাসপাতাল খোঁজা
Understanding medicines|ওষুধ সম্পর্কে জানুন
Uploading medical reports|রিপোর্ট আপলোড
Tracking prescriptions|প্রেসক্রিপশন ট্র্যাকিং
Blood donation|রক্তদান
Privacy|গোপনীয়তা
Doctor Portal|চিকিৎসক পোর্টাল
Doctor Profile & Credentials|চিকিৎসকের প্রোফাইল ও যোগ্যতা
Doctor access|চিকিৎসকের প্রবেশাধিকার
Patient details|রোগীর বিস্তারিত
Patient overview|রোগীর সারসংক্ষেপ
Patient view|রোগীর ভিউ
Waiting patients|অপেক্ষমাণ রোগী
Pending consultation|অপেক্ষমাণ পরামর্শ
Now serving|বর্তমান সিরিয়াল
Start Consultation|পরামর্শ শুরু করুন
Issue prescription to patient|রোগীকে প্রেসক্রিপশন দিন
Availability & Schedule|প্রাপ্যতা ও সময়সূচি
Schedule slot|সময় নির্ধারণ
Next Slot|পরবর্তী সময়
Add slot|সময় যোগ করুন
Save professional profile|পেশাগত প্রোফাইল সংরক্ষণ
Qualifications|যোগ্যতা
Contact details|যোগাযোগের তথ্য
Contact number|যোগাযোগ নম্বর
Hospital Profile & Services|হাসপাতালের প্রোফাইল ও সেবা
Hospital name|হাসপাতালের নাম
Street address|রাস্তার ঠিকানা
Save hospital details|হাসপাতালের তথ্য সংরক্ষণ
Settings|সেটিংস
Profile|প্রোফাইল
Time|সময়
Start date|শুরুর তারিখ
End date|শেষ তারিখ
Active|সক্রিয়
None|নেই
None reported|কিছু জানানো হয়নি
Blood|রক্ত
Blood group|রক্তের গ্রুপ
Allergies|অ্যালার্জি
Conditions|স্বাস্থ্য সমস্যা
Signed out|সাইন আউট হয়েছে
Open Sebu|সেবু খুলুন
Minimize Sebu|সেবু ছোট করুন
Primary navigation|প্রধান নেভিগেশন
Mobile navigation|মোবাইল নেভিগেশন
Navigation menu|নেভিগেশন মেনু
Profile menu|প্রোফাইল মেনু
`;
const extra=`
Patient overview|রোগীর সারসংক্ষেপ
Appointments & Queue|অ্যাপয়েন্টমেন্ট ও সিরিয়াল
Serial & Ref|সিরিয়াল ও রেফারেন্স
Now Serving|বর্তমান সিরিয়াল
Your turn now|এখন আপনার পালা
Advance queue (Demo)|সিরিয়াল এগিয়ে নিন (নমুনা)
Search Dhaka specialists, inspect full profiles, compare fees, and track demonstration queue numbers.|ঢাকার বিশেষজ্ঞ চিকিৎসক খুঁজুন, প্রোফাইল ও ফি তুলনা করুন এবং নমুনা সিরিয়াল দেখুন।
Filter Dhaka hospitals by area, specialisation, and unit availability using sample demonstration data.|নমুনা তথ্য দিয়ে ঢাকার হাসপাতাল এলাকা, বিশেষত্ব ও ইউনিটের প্রাপ্যতা অনুযায়ী বাছাই করুন।
Search Bangladesh medicine prices, compare generics, and test simulated image identification.|বাংলাদেশের ওষুধের মূল্য খুঁজুন, জেনেরিক তুলনা করুন ও নমুনা ছবি শনাক্তকরণ ব্যবহার করুন।
Organise Blood reports, ECGs, X-rays, Prescriptions, and other documents with simulated AI summaries.|রক্ত পরীক্ষা, ইসিজি, এক্স-রে, প্রেসক্রিপশন ও অন্যান্য নথি নমুনা সারসংক্ষেপসহ সাজান।
Add medicines manually or via simulated prescription upload to track remaining stock and run-out dates.|ওষুধ নিজে যোগ করুন অথবা নমুনা প্রেসক্রিপশন আপলোড করে অবশিষ্ট মজুত ও শেষ হওয়ার তারিখ দেখুন।
Structured checklist for your post-discharge instructions and follow-ups.|ছাড়পত্রের পর নির্দেশনা ও ফলোআপের জন্য সাজানো তালিকা।
Every doctor, hospital, report, prescription, and pharmacy connects across one flow.|চিকিৎসক, হাসপাতাল, রিপোর্ট, প্রেসক্রিপশন ও ফার্মেসি এক ধারায় যুক্ত।
Find demonstration donors, register as a voluntary donor, or post a blood request.|নমুনা রক্তদাতা খুঁজুন, স্বেচ্ছায় রক্তদাতা হিসেবে নিবন্ধন করুন বা রক্তের আবেদন করুন।
Prototype emergency shortcuts, contact info, and hospital ER directories. Calls are simulated with confirmation.|জরুরি সেবার নমুনা শর্টকাট, যোগাযোগের তথ্য ও হাসপাতালের জরুরি বিভাগের তালিকা। কল শুধু সিমুলেশন।
Clear prototype documentation on how Seba Setu handles local browser data without misleading security claims.|সেবা সেতুর ব্রাউজারে সংরক্ষিত তথ্য ব্যবস্থাপনার স্বচ্ছ নমুনা নথি।
Scope, limitations, and emergency disclaimers for Seba Setu.|সেবা সেতুর কার্যপরিধি, সীমাবদ্ধতা ও জরুরি সতর্কতা।
Doctor comparison|চিকিৎসক তুলনা
Accepting bookings|বুকিং গ্রহণ চলছে
In clinic schedule|চেম্বারের সময়সূচি
Next available window shown to patients|রোগীদের দেখানো পরবর্তী উপলব্ধ সময়
Available date|উপলব্ধ তারিখ
Available slot|উপলব্ধ সময়
Choose a medical need to see matched hospitals...|উপযুক্ত হাসপাতাল দেখতে চিকিৎসার প্রয়োজন নির্বাচন করুন...
General Ward & Cabin Beds|সাধারণ ও কেবিন শয্যা
Bed, ICU, CCU, HDU & NICU Capacity|শয্যা, আইসিইউ, সিসিইউ, এইচডিইউ ও এনআইসিইউ সক্ষমতা
All Hospitals Overview|সব হাসপাতালের সারসংক্ষেপ
Capacity figures are illustrative demonstration data. Confirm directly with the hospital desk before travelling.|সক্ষমতার সংখ্যা নমুনা তথ্য। যাওয়ার আগে হাসপাতাল থেকে নিশ্চিত করুন।
ICU capacity|আইসিইউ সক্ষমতা
CCU capacity|সিসিইউ সক্ষমতা
Medical Records & Report Interpreter|স্বাস্থ্য রেকর্ড ও রিপোর্ট বিশ্লেষণ
Medicine Indexing & Identification|ওষুধ তালিকা ও শনাক্তকরণ
Upload medicine strip or box image|ওষুধের স্ট্রিপ বা বাক্সের ছবি আপলোড করুন
Run simulated identification|নমুনা শনাক্তকরণ চালান
Sample match|নমুনা মিল
Sample Price|নমুনা মূল্য
Choose Blood report, ECG, X-ray, or Prescription|রক্ত পরীক্ষা, ইসিজি, এক্স-রে বা প্রেসক্রিপশন বাছুন
Upload & simulate analysis|আপলোড ও নমুনা বিশ্লেষণ
Simulated AI Summary (Demonstration Only)|নমুনা এআই সারসংক্ষেপ (শুধু প্রদর্শন)
No documents in this category|এই বিভাগে কোনো নথি নেই
No entries in this timeline category|এই বিভাগে কোনো সময়রেখা তথ্য নেই
2. Select recipient doctor|২. প্রাপক চিকিৎসক নির্বাচন করুন
5. Confirm & simulate share|৫. নিশ্চিত করে নমুনা শেয়ার করুন
Remaining quantity and projected run-out dates are calculated from your available quantity and daily frequency.|প্রাপ্য পরিমাণ ও দৈনিক গ্রহণের হার থেকে অবশিষ্ট পরিমাণ ও শেষ হওয়ার সম্ভাব্য তারিখ গণনা করা হয়।
Extract & add to tracker|তথ্য বের করে ট্র্যাকারে যোগ করুন
Extract sample medicines directly into Medication Tracking.|নমুনা ওষুধ সরাসরি ওষুধ ব্যবস্থাপনায় যোগ করুন।
Select prescription image or PDF|প্রেসক্রিপশনের ছবি বা পিডিএফ নির্বাচন করুন
Demo Request|নমুনা আবেদন
Demo Form|নমুনা ফর্ম
Call desk (Demo)|ডেস্কে কল (নমুনা)
Simulated UI Only|শুধু নমুনা ইন্টারফেস
Simulate 16263 (Shastho Batayon)|১৬২৬৩ স্বাস্থ্য বাতায়ন কল সিমুলেশন
Primary Emergency Contact|প্রধান জরুরি যোগাযোগ
Known allergies|পরিচিত অ্যালার্জি
Active conditions|বর্তমান স্বাস্থ্য সমস্যা
Trust & Transparency · Frontend Prototype|আস্থা ও স্বচ্ছতা · ফ্রন্টএন্ড প্রোটোটাইপ
Hospital Management Portal · Demonstration|হাসপাতাল ব্যবস্থাপনা পোর্টাল · নমুনা
Demonstration Queue Data|নমুনা সিরিয়ালের তথ্য
Call next patient (Demo)|পরবর্তী রোগী ডাকুন (নমুনা)
Sync prescription medicines to Medication Tracking|প্রেসক্রিপশনের ওষুধ ট্র্যাকিংয়ে যুক্ত করুন
In-person fee (BDT)|সরাসরি পরামর্শ ফি (টাকা)
Online fee (BDT)|অনলাইন পরামর্শ ফি (টাকা)
Choose a colour palette for your workspace.|কর্মক্ষেত্রের রঙের প্যালেট বেছে নিন।
All caught up|সব আপডেট দেখা হয়েছে
Min 6 characters|কমপক্ষে ৬ অক্ষর
BM&DC Registration ID or Email|বিএমডিসি নিবন্ধন আইডি বা ইমেইল
Open help center|সেবু খুলুন
`;
// Additional screen, dialog, help and sample-data vocabulary. Keep the English
// source keys stable: option values, routing IDs and stored records use English.
const expanded = `
Frontend Prototype|ফ্রন্টএন্ড প্রোটোটাইপ
Developed by|নির্মাতা
Patient sign in|রোগীর সাইন ইন
Sign in with your email or Bangladesh mobile number.|ইমেইল বা বাংলাদেশের মোবাইল নম্বর দিয়ে সাইন ইন করুন।
e.g. sadman@sebasetu.bd or 01711000111|যেমন sadman@sebasetu.bd অথবা 01711000111
Show password|পাসওয়ার্ড দেখুন
Hide password|পাসওয়ার্ড লুকান
Create patient account|রোগীর অ্যাকাউন্ট তৈরি করুন
Set up your connected Seba Setu profile.|আপনার সেবা সেতু প্রোফাইল তৈরি করুন।
I accept the|আমি গ্রহণ করছি
and|এবং
I provide|আমি প্রদান করছি
medical data consent|চিকিৎসা তথ্য ব্যবহারের সম্মতি
for Seba Setu to organise my reports, prescriptions, and medical records locally.|যাতে সেবা সেতু আমার রিপোর্ট, প্রেসক্রিপশন ও চিকিৎসা নথি এই ডিভাইসে সাজাতে পারে।
e.g. Tasnim Rahman|যেমন Tasnim Rahman
Doctor sign in|চিকিৎসকের সাইন ইন
Access your consultation queue, patient records, and digital prescriptions.|পরামর্শের সিরিয়াল, রোগীর নথি ও ডিজিটাল প্রেসক্রিপশন দেখুন।
Enter password|পাসওয়ার্ড লিখুন
Doctor dashboard|চিকিৎসকের ড্যাশবোর্ড
Demonstration workspace synced with patient bookings.|রোগীর বুকিংয়ের সঙ্গে যুক্ত নমুনা কর্মক্ষেত্র।
Cardiologist|হৃদরোগ বিশেষজ্ঞ
Medicine Specialist|মেডিসিন বিশেষজ্ঞ
Dermatologist|চর্মরোগ বিশেষজ্ঞ
Neurologist|স্নায়ুরোগ বিশেষজ্ঞ
Gynaecologist|স্ত্রীরোগ বিশেষজ্ঞ
Paediatrician|শিশুরোগ বিশেষজ্ঞ
Cardiology|হৃদরোগ
Neurology|স্নায়ুরোগ
Dermatology|চর্মরোগ
Gynaecology|স্ত্রীরোগ
Paediatrics|শিশুরোগ
Medicine|মেডিসিন
Trauma & Emergency|আঘাত ও জরুরি চিকিৎসা
Simulated serial|নমুনা সিরিয়াল
Open|চালু
Paused|স্থগিত
active slots|সক্রিয় সময়
Simulated Patient Queue Control · Serving Serial|নমুনা রোগীর সিরিয়াল নিয়ন্ত্রণ · বর্তমান সিরিয়াল
All queue progressions and patient records below are local demonstration data.|নিচের সকল সিরিয়াল ও রোগীর নথি স্থানীয় নমুনা তথ্য।
Appointment management|অ্যাপয়েন্টমেন্ট ব্যবস্থাপনা
In Consultation|পরামর্শ চলছে
Next stage|পরবর্তী ধাপ
Digital Prescription Composer|ডিজিটাল প্রেসক্রিপশন তৈরি
Syncs to patient|রোগীর সঙ্গে সংযুক্ত হয়
Issued medicines sync immediately to the active patient's Medication Tracking schedule.|প্রদত্ত ওষুধ সক্রিয় রোগীর ওষুধ ব্যবস্থাপনার সময়সূচিতে যুক্ত হয়।
Signed in as|সাইন ইন করেছেন
Select|নির্বাচন করুন
Doctor portal statistics|চিকিৎসক পোর্টালের পরিসংখ্যান
e.g. Atova 10mg|যেমন Atova 10mg
e.g. 1 tablet|যেমন ১টি ট্যাবলেট
e.g. After dinner for 30 days|যেমন রাতের খাবারের পর ৩০ দিন
Chamber & Online Availability|চেম্বার ও অনলাইন পরামর্শের প্রাপ্যতা
Accept new patient appointments on Seba Setu|সেবা সেতুতে নতুন রোগীর অ্যাপয়েন্টমেন্ট গ্রহণ করুন
Consultation modes offered|পরামর্শের মাধ্যম
Online consultation|অনলাইন পরামর্শ
Weekly chamber days|চেম্বারের সাপ্তাহিক দিন
Sat|শনি
Sun|রবি
Mon|সোম
Tue|মঙ্গল
Wed|বুধ
Thu|বৃহস্পতি
Fri|শুক্র
Consultation Time Slots|পরামর্শের সময়সূচি
Changes reflect immediately inside the Patient Find Doctors booking modal.|পরিবর্তন রোগীর চিকিৎসক বুকিং উইন্ডোতে সঙ্গে সঙ্গে দেখা যাবে।
Remove slot|সময় বাদ দিন
e.g. 06:30 PM|যেমন সন্ধ্যা ৬:৩০
Senior interventional cardiologist focusing on hypertension, lipid disorders, and preventive cardiac care.|উচ্চ রক্তচাপ, লিপিড সমস্যা ও প্রতিরোধমূলক হৃদরোগ চিকিৎসায় অভিজ্ঞ ইন্টারভেনশনাল হৃদরোগ বিশেষজ্ঞ।
Hospital affiliation|সংশ্লিষ্ট হাসপাতাল
Consultation fees|পরামর্শ ফি
Chamber days|চেম্বারের দিন
Update professional information (Demo)|পেশাগত তথ্য হালনাগাদ করুন (নমুনা)
BM&DC Reg No.|বিএমডিসি নিবন্ধন নম্বর
Upcoming appointments|আসন্ন অ্যাপয়েন্টমেন্ট
Patients Ahead|আগে অপেক্ষমাণ রোগী
Estimated wait|আনুমানিক অপেক্ষা
Demonstration queue data|নমুনা সিরিয়ালের তথ্য
Attached report|সংযুক্ত রিপোর্ট
1 tablet|১টি ট্যাবলেট
1 capsule|১টি ক্যাপসুল
Thrice daily|দিনে তিনবার
Once daily|দিনে একবার
Twice daily|দিনে দুইবার
After meal|খাবারের পর
30 min before breakfast|সকালের খাবারের ৩০ মিনিট আগে
Before sleep|ঘুমের আগে
After lunch|দুপুরের খাবারের পর
Before dinner|রাতের খাবারের আগে
Est. remaining|আনুমানিক অবশিষ্ট
units|ইউনিট
Run-out|শেষ হওয়ার তারিখ
Taken|গ্রহণ করা হয়েছে
Undo|ফিরিয়ে নিন
Due|গ্রহণ বাকি
Mark taken|গ্রহণ করা হয়েছে চিহ্নিত করুন
Seasonal rhinitis|ঋতুভিত্তিক রাইনাইটিস
Search|খুঁজুন
Health summary statistics|স্বাস্থ্য সারসংক্ষেপের পরিসংখ্যান
Up to|পর্যন্ত
Above|এর বেশি
Lowest fee|সর্বনিম্ন ফি
Highest rated|সর্বোচ্চ রেটিং
Available specialists|উপলব্ধ বিশেষজ্ঞ
Next slot|পরবর্তী সময়
Compare|তুলনা করুন
Active bookings & queue tracking|সক্রিয় বুকিং ও সিরিয়াল ট্র্যাকিং
e.g. Farhana, Cardiologist, Square...|যেমন Farhana, হৃদরোগ বিশেষজ্ঞ, স্কয়ার...
Bashundhara R/A|বসুন্ধরা আবাসিক এলাকা
Bashundhara|বসুন্ধরা
Gulshan 2|গুলশান ২
Gulshan|গুলশান
Panthapath|পান্থপথ
Dhanmondi|ধানমন্ডি
Dhaka|ঢাকা
Mirpur|মিরপুর
Uttara|উত্তরা
Mohammadpur|মোহাম্মদপুর
Kalabagan|কলাবাগান
Bakshibazar|বকশীবাজার
Shantinagar|শান্তিনগর
Shahbagh|শাহবাগ
Evercare Hospital Dhaka|এভারকেয়ার হাসপাতাল ঢাকা
Evercare Hospital OPD|এভারকেয়ার হাসপাতালের বহির্বিভাগ
Evercare Hospital|এভারকেয়ার হাসপাতাল
Square Hospital|স্কয়ার হাসপাতাল
United Hospital|ইউনাইটেড হাসপাতাল
Labaid Specialized Hospital|ল্যাবএইড স্পেশালাইজড হাসপাতাল
Ibn Sina Specialized Hospital|ইবনে সিনা স্পেশালাইজড হাসপাতাল
Dhaka Medical College Hospital|ঢাকা মেডিকেল কলেজ হাসপাতাল
Popular Diagnostic Centre|পপুলার ডায়াগনস্টিক সেন্টার
ICU|আইসিইউ
CCU|সিসিইউ
HDU|এইচডিইউ
NICU|এনআইসিইউ
24/7 Emergency|২৪ ঘণ্টা জরুরি সেবা
Condition-Based Matching (Demo)|উপসর্গভিত্তিক মিল (নমুনা)
Find suitable facilities by medical need|চিকিৎসার প্রয়োজন অনুযায়ী উপযুক্ত প্রতিষ্ঠান খুঁজুন
Informational guidance|তথ্যভিত্তিক নির্দেশনা
Acute chest pain / Cardiac care|তীব্র বুকব্যথা / হৃদরোগ চিকিৎসা
Stroke symptoms / Neurological evaluation|স্ট্রোকের উপসর্গ / স্নায়ুরোগ পরীক্ষা
Newborn / Paediatric critical care|নবজাতক / শিশু নিবিড় পরিচর্যা
Severe breathing distress / ICU observation|তীব্র শ্বাসকষ্ট / আইসিইউ পর্যবেক্ষণ
Maternity / Gynaecological consultation|মাতৃত্ব / স্ত্রীরোগ পরামর্শ
Available / total capacity shown in sample figures|উপলব্ধ ও মোট সক্ষমতা নমুনা সংখ্যায় দেখানো হয়েছে
Listed|তালিকাভুক্ত
e.g. Evercare, Square, Panthapath, Cath Lab...|যেমন এভারকেয়ার, স্কয়ার, পান্থপথ, ক্যাথ ল্যাব...
General bed availability ratio|সাধারণ শয্যার প্রাপ্যতার অনুপাত
Tablet|ট্যাবলেট
Capsule|ক্যাপসুল
Chewable Tablet|চিবিয়ে খাওয়ার ট্যাবলেট
Similar generic names are informational suggestions only — never an automatic prescription replacement.|একই জেনেরিকের নাম শুধু তথ্যের জন্য — প্রেসক্রিপশনের বিকল্প নয়।
Pharmacies|ফার্মেসি
Similar generics (info only)|একই জেনেরিক (শুধু তথ্য)
Check pharmacy availability|ফার্মেসিতে প্রাপ্যতা দেখুন
strip|স্ট্রিপ
tabs|ট্যাবলেট
caps|ক্যাপসুল
Medicine image identification|ওষুধের ছবি শনাক্তকরণ
Simulation|সিমুলেশন
JPG or PNG · Local preview only|জেপিজি বা পিএনজি · শুধু স্থানীয় প্রিভিউ
Choose file|ফাইল নির্বাচন করুন
No file chosen|ফাইল নির্বাচন করা হয়নি
Sample Napa 500mg|নমুনা Napa 500mg
Upload a medicine strip image or load a sample strip to preview.|প্রিভিউ দেখতে ওষুধের স্ট্রিপের ছবি আপলোড করুন অথবা নমুনা খুলুন।
Upload medical document|চিকিৎসা নথি আপলোড করুন
PDF, JPG, or PNG · Previews stay local|পিডিএফ, জেপিজি বা পিএনজি · প্রিভিউ এই ডিভাইসেই থাকে
Load sample Blood Report|নমুনা রক্ত পরীক্ষার রিপোর্ট খুলুন
ECG|ইসিজি
X-ray|এক্স-রে
Other document|অন্যান্য নথি
Simulated analysis demonstration only — not clinical diagnosis.|বিশ্লেষণ শুধু নমুনা প্রদর্শন — রোগ নির্ণয় নয়।
Filter & preview saved documents|সংরক্ষিত নথি বাছাই ও প্রিভিউ করুন
Structured health timeline and consent-based simulated sharing for|সাজানো স্বাস্থ্য সময়রেখা ও সম্মতিভিত্তিক নমুনা শেয়ারিং:
Structured medical timeline|সাজানো চিকিৎসা সময়রেখা
Consultations, prescriptions, reports, events & prior medications|পরামর্শ, প্রেসক্রিপশন, রিপোর্ট, চিকিৎসার ঘটনা ও আগের ওষুধ
Consultations|পরামর্শ
Medical Reports|চিকিৎসা রিপোর্ট
Prescriptions|প্রেসক্রিপশন
Previous Medications|আগের ওষুধ
Medical Events|চিকিৎসার ঘটনা
Cardiology Follow-up Prescription|হৃদরোগ ফলোআপ প্রেসক্রিপশন
CBC & Lipid Panel Uploaded|সিবিসি ও লিপিড প্যানেল আপলোড হয়েছে
Completed Course|সম্পন্ন কোর্স
7-day sinusitis course completed without adverse reactions|কোনো বিরূপ প্রতিক্রিয়া ছাড়াই সাইনুসাইটিসের ৭ দিনের কোর্স সম্পন্ন হয়েছে
Dengue Fever Recovery & Platelet Follow-up|ডেঙ্গু থেকে সুস্থতা ও প্লেটলেট ফলোআপ
Managed with oral hydration & monitoring; full recovery recorded|মুখে তরল গ্রহণ ও পর্যবেক্ষণের মাধ্যমে চিকিৎসা; সম্পূর্ণ সুস্থতা নথিভুক্ত
Share a sample history summary|নমুনা স্বাস্থ্য ইতিহাসের সারসংক্ষেপ শেয়ার করুন
Choose records to include, preview the simulated summary, confirm consent, and share locally.|নথি নির্বাচন, নমুনা সারসংক্ষেপ প্রিভিউ, সম্মতি নিশ্চিত ও স্থানীয়ভাবে শেয়ার করুন।
1. Select records to share|১. শেয়ার করার নথি নির্বাচন করুন
3. Preview summary|৩. সারসংক্ষেপ প্রিভিউ
4. I confirm consent to simulate sharing the selected records with|৪. নির্বাচিত নথি নমুনা হিসেবে শেয়ার করতে সম্মতি দিচ্ছি:
(frontend prototype only).|(শুধু ফ্রন্টএন্ড প্রোটোটাইপ)।
Morning reminders|সকালের রিমাইন্ডার
Afternoon reminders|দুপুরের রিমাইন্ডার
Night reminders|রাতের রিমাইন্ডার
Recovery checklist|সুস্থতার চেকলিস্ট
Review discharge medication timing with treating physician|চিকিৎসকের সঙ্গে ছাড়পত্রের ওষুধ গ্রহণের সময় যাচাই করুন
Complete fasting blood glucose check before follow-up visit|ফলোআপের আগে খালি পেটে রক্তের গ্লুকোজ পরীক্ষা করুন
Monitor resting blood pressure twice daily for 7 days|৭ দিন প্রতিদিন দুইবার বিশ্রামকালীন রক্তচাপ পর্যবেক্ষণ করুন
Book 14-day cardiology follow-up appointment|১৪ দিনের হৃদরোগ ফলোআপ অ্যাপয়েন্টমেন্ট বুক করুন
Add discharge summary or task|ছাড়পত্রের সারসংক্ষেপ বা কাজ যোগ করুন
PDF, JPG or PNG|পিডিএফ, জেপিজি বা পিএনজি
Load sample checklist|নমুনা চেকলিস্ট খুলুন
e.g. Check resting pulse before breakfast|যেমন সকালের খাবারের আগে বিশ্রামকালীন নাড়ি পরীক্ষা করুন
Compare Dhaka specialists, profiles, and fees.|ঢাকার বিশেষজ্ঞ, প্রোফাইল ও ফি তুলনা করুন।
Condition-based matching & ICU/CCU capacity.|উপসর্গভিত্তিক মিল ও আইসিইউ/সিসিইউ সক্ষমতা।
Link prescription straight into Medication Tracking.|প্রেসক্রিপশন সরাসরি ওষুধ ব্যবস্থাপনায় যুক্ত করুন।
Connected profile|সংযুক্ত প্রোফাইল
Available Now|এখন উপলব্ধ
On Call|ডাকলে উপলব্ধ
Recovering|সুস্থ হচ্ছেন
Eligible (90+ days ago)|যোগ্য (৯০ বা তার বেশি দিন আগে)
Recent (< 90 days)|সাম্প্রতিক (৯০ দিনের কম)
All donor profiles below are fictional demonstration entries for Aethermind 2026 Round 1.|নিচের সব রক্তদাতার প্রোফাইল কাল্পনিক নমুনা তথ্য।
Demonstration donor profiles|নমুনা রক্তদাতার প্রোফাইল
Demo|নমুনা
Last donated|সর্বশেষ রক্তদান
Active blood requests|সক্রিয় রক্তের আবেদন
Critical (Within 2 hrs)|অতি জরুরি (২ ঘণ্টার মধ্যে)
Dhaka blood bank centers|ঢাকার রক্তব্যাংক কেন্দ্র
Quantum Blood Bank Lab|কোয়ান্টাম ব্লাড ব্যাংক ল্যাব
Sandhani — DMCH Unit|সন্ধানী — ঢাকা মেডিকেল ইউনিট
Bangladesh Red Crescent Blood Center|বাংলাদেশ রেড ক্রিসেন্ট রক্তকেন্দ্র
Badhan Blood Bank — DU Zone|বাঁধন রক্তব্যাংক — ঢাকা বিশ্ববিদ্যালয় জোন
24/7 Open|২৪ ঘণ্টা খোলা
Cross-matching & platelet separation available|ক্রস-ম্যাচিং ও প্লেটলেট আলাদা করার সুবিধা আছে
Active Donors|সক্রিয় রক্তদাতা
Voluntary student-run donor network|শিক্ষার্থীদের পরিচালিত স্বেচ্ছা রক্তদান নেটওয়ার্ক
Aurangzeb Road|আওরঙ্গজেব রোড
Screened whole blood & packed RBC|পরীক্ষিত পূর্ণ রক্ত ও প্যাকড লোহিত রক্তকণিকা
TSC|টিএসসি
Donor Call|রক্তদাতার ডাক
Rapid emergency student donor coordination|জরুরি রক্তদানে শিক্ষার্থীদের দ্রুত সমন্বয়
Become a voluntary donor|স্বেচ্ছায় রক্তদাতা হন
Post a blood request|রক্তের আবেদন পোস্ট করুন
bag|ব্যাগ
bags|ব্যাগ
Urgent (Today)|জরুরি (আজ)
Scheduled|নির্ধারিত
e.g. Tariqul Islam|যেমন Tariqul Islam
e.g. Dhanmondi|যেমন ধানমন্ডি
e.g. Dhaka Medical College Hospital|যেমন ঢাকা মেডিকেল কলেজ হাসপাতাল
e.g. Bakshibazar, Dhaka|যেমন বকশীবাজার, ঢাকা
Attendant name & phone (017XXXXXXXX)|সহকারীর নাম ও ফোন (017XXXXXXXX)
Lazz Pharma|লাজ ফার্মা
Tamanna Pharmacy|তামান্না ফার্মেসি
Popular Medicine Corner|পপুলার মেডিসিন কর্নার
Wellbeing Pharmacy|ওয়েলবিয়িং ফার্মেসি
Mirpur Road|মিরপুর রোড
Plot|প্লট
Gulshan Circle 2|গুলশান সার্কেল ২
Green Road Crossing|গ্রিন রোড মোড়
Road|রোড
Block|ব্লক
Home delivery|হোম ডেলিভারি
Pickup & courier|নিজে সংগ্রহ ও কুরিয়ার
e.g. Lazz Pharma, Kalabagan, Napa...|যেমন লাজ ফার্মা, কলাবাগান, Napa...
Bangladesh Emergency Simulation|বাংলাদেশ জরুরি সেবার সিমুলেশন
This prototype cannot dial or dispatch emergency services. In a real emergency in Bangladesh, dial|এই প্রোটোটাইপ জরুরি সেবায় কল বা অ্যাম্বুলেন্স পাঠাতে পারে না। বাংলাদেশে প্রকৃত জরুরি অবস্থায় কল করুন
directly from your phone.|সরাসরি আপনার ফোন থেকে।
How do I book an appointment and track my serial?|অ্যাপয়েন্টমেন্ট বুক ও সিরিয়াল ট্র্যাক করব কীভাবে?
How can I find hospitals for a medical need?|চিকিৎসার প্রয়োজন অনুযায়ী হাসপাতাল খুঁজব কীভাবে?
How do I check medicine prices and generic info?|ওষুধের দাম ও জেনেরিক তথ্য দেখব কীভাবে?
How do I upload and preview medical reports?|চিকিৎসা রিপোর্ট আপলোড ও প্রিভিউ করব কীভাবে?
How do I track prescriptions and run-out dates?|প্রেসক্রিপশন ও ওষুধ শেষ হওয়ার তারিখ ট্র্যাক করব কীভাবে?
How do blood requests and donor registration work?|রক্তের আবেদন ও রক্তদাতা নিবন্ধন কীভাবে কাজ করে?
How is my privacy handled in Seba Setu?|সেবা সেতুতে আমার গোপনীয়তা কীভাবে রক্ষা করা হয়?
Go to Find doctors, open a Doctor Profile, select In-person or Online, date, and slot. After confirming, you get a serial number, reference ID, and simulated queue updates.|চিকিৎসক খুঁজুন পাতায় যান, প্রোফাইল খুলুন, সরাসরি বা অনলাইন, তারিখ ও সময় নির্বাচন করুন। নিশ্চিত করলে সিরিয়াল, রেফারেন্স আইডি ও নমুনা আপডেট পাবেন।
Open Hospitals, filter by Dhaka area, specialisation, or ICU/CCU/NICU availability, or select a condition under Condition-Based Matching.|হাসপাতাল পাতায় ঢাকার এলাকা, বিশেষায়ন বা আইসিইউ/সিসিইউ/এনআইসিইউ প্রাপ্যতা দিয়ে বাছাই করুন, অথবা উপসর্গ নির্বাচন করুন।
Open Medicines to search Bangladesh brands, BDT prices, and informational similar generics—or test simulated strip image identification.|ওষুধ পাতায় বাংলাদেশের ব্র্যান্ড, টাকায় মূল্য ও একই জেনেরিকের তথ্য খুঁজুন অথবা নমুনা স্ট্রিপ শনাক্তকরণ পরীক্ষা করুন।
Go to Report interpreter to upload Blood reports, ECGs, X-rays, or Prescriptions, preview findings, and view simulated AI summaries.|রিপোর্ট বিশ্লেষণ পাতায় রক্ত পরীক্ষা, ইসিজি, এক্স-রে বা প্রেসক্রিপশন আপলোড করুন এবং নমুনা সারসংক্ষেপ দেখুন।
Open Medication tracking to add medicines manually or upload a sample prescription. Remaining quantity and projected run-out dates update automatically.|ওষুধ ব্যবস্থাপনা পাতায় ওষুধ যোগ করুন বা নমুনা প্রেসক্রিপশন আপলোড করুন। অবশিষ্ট পরিমাণ ও শেষ হওয়ার সম্ভাব্য তারিখ স্বয়ংক্রিয়ভাবে হালনাগাদ হবে।
Open Blood bank to filter fictional demo donors by blood group, location, and availability, post a blood request, or register as a voluntary donor.|রক্তব্যাংকে রক্তের গ্রুপ, এলাকা ও প্রাপ্যতা অনুযায়ী নমুনা দাতা খুঁজুন, রক্তের আবেদন করুন বা স্বেচ্ছায় রক্তদাতা হিসেবে নিবন্ধন করুন।
All records, uploads, and consents stay inside your browser's localStorage for this Round 1 frontend prototype—nothing is sent to external servers.|সব নথি, আপলোড ও সম্মতি এই ফ্রন্টএন্ড প্রোটোটাইপে ব্রাউজারের স্থানীয় স্টোরেজে থাকে—বাইরের সার্ভারে পাঠানো হয় না।
1. Personal Information Collection|১. ব্যক্তিগত তথ্য সংগ্রহ
Profile fields entered during sign-up (name, email, phone, date of birth, gender) are stored only inside your current browser's|নিবন্ধনের সময় দেওয়া নাম, ইমেইল, ফোন, জন্মতারিখ ও লিঙ্গ শুধু বর্তমান ব্রাউজারের
localStorage|স্থানীয় স্টোরেজে
for prototype demonstration.|প্রোটোটাইপ প্রদর্শনের জন্য সংরক্ষিত হয়।
2. Medical Document Handling|২. চিকিৎসা নথি ব্যবস্থাপনা
Uploaded Blood reports, ECGs, X-rays, and images remain strictly on your device in memory or browser storage. No external server upload occurs.|আপলোড করা রক্ত পরীক্ষা, ইসিজি, এক্স-রে ও ছবি আপনার ডিভাইসের মেমরি বা ব্রাউজার স্টোরেজে থাকে। বাইরের সার্ভারে আপলোড হয় না।
3. Prescription Privacy|৩. প্রেসক্রিপশনের গোপনীয়তা
Medication lists, dosages, and reminder schedules are managed locally to simulate connected adherence tracking.|ওষুধের তালিকা, ডোজ ও রিমাইন্ডার স্থানীয়ভাবে পরিচালিত হয়।
4. Medical Record Sharing|৪. চিকিৎসা নথি শেয়ারিং
Sharing a summary with a doctor inside Portable Health Records is a frontend-only simulation that requires explicit checkbox confirmation before generating a local receipt.|স্বাস্থ্য নথিতে চিকিৎসকের সঙ্গে সারসংক্ষেপ শেয়ার করা শুধু ফ্রন্টএন্ড সিমুলেশন। স্থানীয় রসিদ তৈরির আগে স্পষ্ট সম্মতি প্রয়োজন।
5. User Consent, Data Access & Rights|৫. ব্যবহারকারীর সম্মতি, তথ্য প্রবেশাধিকার ও অধিকার
You control which documents are selected for simulated sharing, and you may clear your browser storage or log out at any time. This prototype makes no claims of HIPAA, GDPR, ISO, or clinical-grade encryption certification.|নমুনা শেয়ারিংয়ের জন্য কোন নথি নির্বাচন করবেন তা আপনি নিয়ন্ত্রণ করেন। যেকোনো সময় ব্রাউজার স্টোরেজ মুছতে বা লগ আউট করতে পারেন। এই প্রোটোটাইপ হিপা, জিডিপিআর, আইএসও বা ক্লিনিক্যাল এনক্রিপশন সার্টিফিকেশনের দাবি করে না।
Manage your prototype privacy consents|প্রোটোটাইপের গোপনীয়তা সম্মতি পরিচালনা করুন
I consent to storing my demonstration profile and medical documents locally in browser storage.|আমি নমুনা প্রোফাইল ও চিকিৎসা নথি ব্রাউজারের স্থানীয় স্টোরেজে রাখতে সম্মতি দিচ্ছি।
I understand that report summaries, medicine strip matching, and FAQ replies are simulated frontend demonstrations.|আমি বুঝি যে রিপোর্ট সারসংক্ষেপ, ওষুধের স্ট্রিপ শনাক্তকরণ ও প্রশ্নের উত্তর নমুনা ফ্রন্টএন্ড প্রদর্শন।
1. Prototype Care Coordination Only|১. শুধুমাত্র নমুনা স্বাস্থ্যসেবা সমন্বয়
Seba Setu is a Round 1 frontend prototype for Aethermind 2026. Doctor fees, hospital bed counts, pharmacy prices, blood donors, and queue serials are fictional demonstration data.|সেবা সেতু একটি ফ্রন্টএন্ড প্রোটোটাইপ। চিকিৎসকের ফি, হাসপাতালের শয্যা, ফার্মেসির দাম, রক্তদাতা ও সিরিয়াল কাল্পনিক নমুনা তথ্য।
2. Limitations of Simulated AI Features|২. নমুনা এআই বৈশিষ্ট্যের সীমাবদ্ধতা
No real AI or machine learning models are connected. Simulated AI report summaries, medicine image recognition, and the rule-based FAQ assistant must never be relied upon for diagnosis or treatment changes.|প্রকৃত এআই বা মেশিন লার্নিং মডেল যুক্ত নেই। নমুনা এআই রিপোর্ট সারসংক্ষেপ, ওষুধের ছবি শনাক্তকরণ বা নিয়মভিত্তিক সহকারী রোগ নির্ণয় বা চিকিৎসা পরিবর্তনের জন্য ব্যবহার করা যাবে না।
3. Emergency Disclaimer|৩. জরুরি সেবা সংক্রান্ত সতর্কতা
Seba Setu does not contact emergency services or dispatch ambulances. In any medical emergency in Bangladesh, dial|সেবা সেতু জরুরি সেবায় যোগাযোগ বা অ্যাম্বুলেন্স পাঠায় না। বাংলাদেশে চিকিৎসা জরুরি অবস্থায় কল করুন
directly from your telephone or go to the nearest emergency room.|সরাসরি আপনার ফোন থেকে অথবা নিকটস্থ জরুরি বিভাগে যান।
4. User Rights & Consent|৪. ব্যবহারকারীর অধিকার ও সম্মতি
Use of simulated record sharing and donor registration features requires explicit frontend consent and may be revoked or cleared locally at any time.|নমুনা নথি শেয়ারিং ও রক্তদাতা নিবন্ধনের জন্য স্পষ্ট সম্মতি প্রয়োজন এবং যেকোনো সময় তা স্থানীয়ভাবে প্রত্যাহার বা মুছে ফেলা যায়।
Acknowledge prototype terms|প্রোটোটাইপের শর্ত স্বীকার করুন
I acknowledge that Seba Setu is a frontend prototype, simulated AI outputs are not medical advice, and 999 must be dialled directly in emergencies.|আমি স্বীকার করছি সেবা সেতু একটি ফ্রন্টএন্ড প্রোটোটাইপ, নমুনা এআই ফলাফল চিকিৎসা পরামর্শ নয় এবং জরুরি অবস্থায় সরাসরি ৯৯৯ নম্বরে কল করতে হবে।
Slate teal|স্লেট টিল
Terracotta|পোড়ামাটির রং
Deep Plum|গাঢ় বেগুনি
Obsidian|অবসিডিয়ান
Primary|প্রধান রং
Primary Hover|প্রধান হোভার রং
Secondary (Mist Blue)|গৌণ রং (হালকা নীল)
Light Grey Accent|হালকা ধূসর অ্যাকসেন্ট
Background (Light Grey)|পটভূমি (হালকা ধূসর)
Surface (Card)|সারফেস (কার্ড)
Text Primary|প্রধান লেখার রং
Text Muted|গৌণ লেখার রং
Border|সীমানা
Success|সাফল্য
Warning|সতর্কতা
Error|ত্রুটি
Switch palette|রঙের প্যালেট বদলান
Community Care · Fictional Demo Data|কমিউনিটি সেবা · কাল্পনিক নমুনা তথ্য
Add to Medication Tracking|ওষুধ ব্যবস্থাপনায় যোগ করুন
Your booked consultations and live serial numbers will appear here.|বুক করা পরামর্শ ও নমুনা সিরিয়াল এখানে দেখা যাবে।
2 medicines extracted to tracking|২টি ওষুধ ট্র্যাকারে যোগ হয়েছে
Choose a report file or load the sample first|আগে রিপোর্ট ফাইল বা নমুনা নির্বাচন করুন
Compare up to 3 doctors at a time|একবারে সর্বোচ্চ ৩ জন চিকিৎসক তুলনা করুন
Compare up to 3 hospitals|সর্বোচ্চ ৩টি হাসপাতাল তুলনা করুন
Compare up to 3 medicines|সর্বোচ্চ ৩টি ওষুধ তুলনা করুন
Confirming adds Atova 10mg (Night · 30 tabs) and Maxpro 20mg (Morning · 14 caps) to your schedule.|নিশ্চিত করলে Atova 10mg (রাতে ৩০ ট্যাবলেট) ও Maxpro 20mg (সকালে ১৪ ক্যাপসুল) সময়সূচিতে যুক্ত হবে।
Doctor profile updated|চিকিৎসকের প্রোফাইল হালনাগাদ হয়েছে
Enter a medicine name|ওষুধের নাম লিখুন
Enter a task description|কাজের বিবরণ লিখুন
Enter medicine name|ওষুধের নাম লিখুন
Fill in name, location, and contact number|নাম, এলাকা ও যোগাযোগ নম্বর পূরণ করুন
General|সাধারণ
Keep at least one consultation mode|অন্তত একটি পরামর্শের মাধ্যম রাখুন
Medicine added to schedule|সময়সূচিতে ওষুধ যোগ হয়েছে
No waiting patients remaining in demo queue|নমুনা সিরিয়ালে আর অপেক্ষমাণ রোগী নেই
Notifications marked read|বিজ্ঞপ্তি পড়া হয়েছে চিহ্নিত করা হয়েছে
Please confirm consent before simulated sharing|নমুনা শেয়ারিংয়ের আগে সম্মতি নিশ্চিত করুন
Prototype consent preference updated|প্রোটোটাইপের সম্মতির পছন্দ হালনাগাদ হয়েছে
Recovery task added|সুস্থতার কাজ যোগ হয়েছে
Report uploaded & analysed (Demo)|রিপোর্ট আপলোড ও বিশ্লেষণ হয়েছে (নমুনা)
Sample Rx Ready|নমুনা প্রেসক্রিপশন প্রস্তুত
Sample discharge task added|নমুনা ছাড়পত্রের কাজ যোগ হয়েছে
Sample report added|নমুনা রিপোর্ট যোগ হয়েছে
Sample strip loaded & simulated match ready|নমুনা স্ট্রিপ খোলা ও মিল প্রস্তুত
Select at least 2 doctors to compare|তুলনা করতে অন্তত ২ জন চিকিৎসক নির্বাচন করুন
Select at least 2 hospitals to compare|তুলনা করতে অন্তত ২টি হাসপাতাল নির্বাচন করুন
Select at least 2 medicines to compare|তুলনা করতে অন্তত ২টি ওষুধ নির্বাচন করুন
Select at least one record to share|শেয়ার করতে অন্তত একটি নথি নির্বাচন করুন
Signed in to Doctor Dashboard|চিকিৎসকের ড্যাশবোর্ডে সাইন ইন হয়েছে
Simulated AI identification complete|নমুনা এআই শনাক্তকরণ সম্পন্ন
Try doctors, hospitals, medicines, or blood|চিকিৎসক, হাসপাতাল, ওষুধ বা রক্ত খুঁজুন
Upload an image or load the sample strip first|আগে ছবি আপলোড বা নমুনা স্ট্রিপ খুলুন
Use Advance queue (Demo) on Overview or Find doctors to simulate real-time serial progression.|সারসংক্ষেপ বা চিকিৎসক পাতায় নমুনা সিরিয়াল এগিয়ে নিন।
e.g. Napa 500mg|যেমন Napa 500mg
Click to cycle|পরিবর্তন করতে ক্লিক করুন
Manage|পরিচালনা করুন
Toggle|পরিবর্তন করুন
Sebu care assistant|সেবু স্বাস্থ্যসেবা সহকারী
Health overview|স্বাস্থ্যের সারসংক্ষেপ
Care matching · Demo|স্বাস্থ্যসেবার মিল · নমুনা
Symptoms, location, budget...|উপসর্গ, এলাকা, বাজেট...
No matches found. Try doctor, ICU, Napa, or blood.|কোনো মিল নেই। চিকিৎসক, আইসিইউ, Napa বা রক্ত খুঁজুন।
AM|সকাল
PM|বিকাল/রাত
Paracetamol|প্যারাসিটামল
Omeprazole|ওমিপ্রাজল
Montelukast|মন্টেলুকাস্ট
Ascorbic Acid (Vitamin C)|অ্যাসকরবিক অ্যাসিড (ভিটামিন সি)
Esomeprazole|ইসোমিপ্রাজল
Azithromycin|অ্যাজিথ্রোমাইসিন
Beximco Pharmaceuticals|বেক্সিমকো ফার্মাসিউটিক্যালস
Square Pharmaceuticals|স্কয়ার ফার্মাসিউটিক্যালস
ACME Laboratories|একমি ল্যাবরেটরিজ
Healthcare Pharmaceuticals|হেলথকেয়ার ফার্মাসিউটিক্যালস
Baseline record active|প্রাথমিক নথি সক্রিয়
BP|রক্তচাপ
`;
// Dialogs, sample clinical summaries and additional interface states.
const dialogs = `
Simulated Analysis Results|নমুনা বিশ্লেষণের ফলাফল
Hemoglobin (Hb)|হিমোগ্লোবিন (Hb)
Fasting Blood Glucose|খালি পেটে রক্তের গ্লুকোজ
LDL Cholesterol|এলডিএল কোলেস্টেরল
Serum Creatinine|সিরাম ক্রিয়েটিনিন
Hemoglobin and kidney function are within normal bounds. LDL cholesterol and fasting glucose are mildly above reference ranges; discuss lifestyle and follow-up testing with your physician.|হিমোগ্লোবিন ও কিডনির কার্যকারিতা স্বাভাবিক সীমায় রয়েছে। এলডিএল কোলেস্টেরল ও খালি পেটে গ্লুকোজ রেফারেন্স সীমার চেয়ে সামান্য বেশি; জীবনযাপন ও ফলোআপ পরীক্ষা নিয়ে চিকিৎসকের সঙ্গে আলোচনা করুন।
Prescribed Items|প্রেসক্রিপশনে দেওয়া ওষুধ
Contains 2 daily medications synced with Seba Setu Medication Tracking.|দৈনিক গ্রহণের ২টি ওষুধ সেবা সেতুর ওষুধ ব্যবস্থাপনায় যুক্ত রয়েছে।
clinical experience|চিকিৎসার অভিজ্ঞতা
Affiliated with|সংশ্লিষ্ট প্রতিষ্ঠান
Fees|ফি
Available dates|উপলব্ধ তারিখসমূহ
Quick-book available slots|উপলব্ধ সময় দ্রুত বুক করুন
ICU beds|আইসিইউ শয্যা
CCU beds|সিসিইউ শয্যা
beds|শয্যা
Facilities|সুবিধাসমূহ
Cath Lab|ক্যাথ ল্যাব
Stroke Unit|স্ট্রোক ইউনিট
Cardiac Diagnostic|হৃদরোগ পরীক্ষা
Diagnostic Lab|পরীক্ষাগার
24/7 Trauma & Cardiac ER|২৪ ঘণ্টা আঘাত ও হৃদরোগের জরুরি বিভাগ
24/7 Emergency & Stroke Unit|২৪ ঘণ্টা জরুরি ও স্ট্রোক ইউনিট
24/7 Emergency Care|২৪ ঘণ্টা জরুরি সেবা
24/7 Cardiac Diagnostic & ER|২৪ ঘণ্টা হৃদরোগ পরীক্ষা ও জরুরি বিভাগ
24/7 Diagnostic & Emergency|২৪ ঘণ্টা পরীক্ষা ও জরুরি সেবা
Specialists practicing at|এখানে পরামর্শ প্রদানকারী বিশেষজ্ঞ:
Internal medicine consultant managing fever syndromes, diabetes, thyroid care, and adult chronic conditions.|জ্বর, ডায়াবেটিস, থাইরয়েড এবং প্রাপ্তবয়স্কদের দীর্ঘমেয়াদি রোগের মেডিসিন পরামর্শক।
Clinical dermatologist treating eczema, fungal infections, allergic skin reactions, and hair disorders.|একজিমা, ছত্রাক সংক্রমণ, ত্বকের অ্যালার্জি ও চুলের সমস্যার চিকিৎসায় বিশেষজ্ঞ।
Neurology consultant specialising in migraine, stroke rehabilitation, neuropathy, and seizure management.|মাইগ্রেন, স্ট্রোক পুনর্বাসন, নিউরোপ্যাথি ও খিঁচুনি ব্যবস্থাপনায় স্নায়ুরোগ পরামর্শক।
Obstetrics and gynaecology specialist supporting antenatal care, PCOS management, and maternal wellness.|গর্ভকালীন পরিচর্যা, পিসিওএস ব্যবস্থাপনা ও মাতৃস্বাস্থ্যে প্রসূতি ও স্ত্রীরোগ বিশেষজ্ঞ।
Senior child health specialist focused on paediatric nutrition, immunization, and neonatal follow-ups.|শিশুপুষ্টি, টিকাদান ও নবজাতকের ফলোআপে অভিজ্ঞ শিশুরোগ বিশেষজ্ঞ।
Your diagnostic reports, prescriptions, and medical records are stored locally in your browser during this prototype. No personal health information is transmitted to external servers.|এই প্রোটোটাইপে আপনার রিপোর্ট, প্রেসক্রিপশন ও চিকিৎসা নথি ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত হয়। ব্যক্তিগত স্বাস্থ্যতথ্য বাইরের সার্ভারে পাঠানো হয় না।
Seba Setu provides healthcare coordination tools and illustrative Bangladesh demo data. Always consult a qualified doctor and dial 999 for medical emergencies.|সেবা সেতু স্বাস্থ্যসেবা সমন্বয়ের সরঞ্জাম ও বাংলাদেশের নমুনা তথ্য প্রদান করে। সর্বদা যোগ্য চিকিৎসকের পরামর্শ নিন এবং জরুরি চিকিৎসার জন্য ৯৯৯ নম্বরে কল করুন।
Privacy policy & medical data consent|গোপনীয়তা নীতি ও চিকিৎসা তথ্যের সম্মতি
Simulated Patient Queue Control|নমুনা রোগীর সিরিয়াল নিয়ন্ত্রণ
Serving Serial|বর্তমান সিরিয়াল
Attached report|সংযুক্ত রিপোর্ট
Before breakfast|সকালের খাবারের আগে
Before meal|খাবারের আগে
Morning dose due|সকালের ডোজ বাকি
Low medicine alert|ওষুধ কমে যাওয়ার সতর্কতা
Projected run-out in|শেষ হওয়ার সম্ভাব্য সময়
patients ahead|আগে অপেক্ষমাণ রোগী
Evercare Hospital|এভারকেয়ার হাসপাতাল
House|বাড়ি
Bir Uttam Qazi Nuruzzaman Sarak|বীর উত্তম কাজী নুরুজ্জামান সড়ক
Document Status|নথির অবস্থা
Uploaded locally|এই ডিভাইসে আপলোড হয়েছে
Ready for review|পর্যালোচনার জন্য প্রস্তুত
Document stored locally for discussion with your doctor. No live AI diagnosis was generated.|চিকিৎসকের সঙ্গে আলোচনার জন্য নথিটি স্থানীয়ভাবে সংরক্ষিত। প্রকৃত এআই রোগ নির্ণয় করা হয়নি।
Prescription medicines already active in tracker|প্রেসক্রিপশনের ওষুধ ইতিমধ্যে ট্র্যাকারে সক্রিয় রয়েছে
From prescription|প্রেসক্রিপশন থেকে
As prescribed|প্রেসক্রিপশন অনুযায়ী
Prescribed by|প্রেসক্রিপশন দিয়েছেন
Issued by|প্রদান করেছেন
New prescription added|নতুন প্রেসক্রিপশন যোগ হয়েছে
Added slot|সময় যোগ হয়েছে
Select a doctor to share|শেয়ার করতে চিকিৎসক নির্বাচন করুন
Uploaded medical document preview|আপলোড করা চিকিৎসা নথির প্রিভিউ
Obs & Gynae|প্রসূতি ও স্ত্রীরোগ
Square|স্কয়ার
ACME|একমি
Incepta|ইনসেপ্টা
Eskayef|এসকেএফ
Opsonin|অপসোনিন
Aristopharma|এরিস্টোফার্মা
Beximco|বেক্সিমকো
Renata|রেনাটা
Hello! I’m Sebu. Tell me your symptoms, preferred location and consultation budget in taka.|হ্যালো! আমি সেবু। আপনার উপসর্গ, পছন্দের এলাকা এবং পরামর্শ ফি-এর বাজেট জানান।
`;

  // Doctor registration and local account feedback.
  const doctorAuth = `
Doctor's full name|চিকিৎসকের পূর্ণ নাম
BM&DC registration number|বিএমডিসি নিবন্ধন নম্বর
Qualification|শিক্ষাগত যোগ্যতা
Select qualification|যোগ্যতা নির্বাচন করুন
MBBS|এমবিবিএস
BDS|বিডিএস
Phone number or email|মোবাইল নম্বর অথবা ইমেইল
Create doctor account|চিকিৎসকের অ্যাকাউন্ট তৈরি করুন
Register your professional details to set up your doctor workspace.|চিকিৎসকের কর্মক্ষেত্র তৈরি করতে আপনার পেশাগত তথ্য নিবন্ধন করুন।
Registration is stored on this browser only. BM&DC credentials are not verified.|নিবন্ধন শুধু এই ব্রাউজারে সংরক্ষিত থাকে। বিএমডিসি সনদ যাচাই করা হয়নি।
BM&DC registration number, phone or email|বিএমডিসি নিবন্ধন নম্বর, মোবাইল অথবা ইমেইল
Enter your registration number or contact|নিবন্ধন নম্বর বা যোগাযোগের তথ্য লিখুন
Enter your registration number, phone or email.|নিবন্ধন নম্বর, মোবাইল অথবা ইমেইল লিখুন।
e.g. Dr. Tasnim Rahman|যেমন: Dr. Tasnim Rahman
e.g. A-12345|যেমন: A-12345
017XXXXXXXX or name@example.com|017XXXXXXXX অথবা name@example.com
Min 8 characters|কমপক্ষে ৮ অক্ষর
Minimum 8 characters required.|কমপক্ষে ৮ অক্ষর প্রয়োজন।
Enter a valid registration number.|সঠিক নিবন্ধন নম্বর লিখুন।
Please select MBBS or BDS.|এমবিবিএস অথবা বিডিএস নির্বাচন করুন।
Enter a valid Bangladesh mobile number or email address.|সঠিক বাংলাদেশি মোবাইল নম্বর অথবা ইমেইল লিখুন।
This registration number is already in use.|এই নিবন্ধন নম্বরটি ইতোমধ্যে ব্যবহৃত হয়েছে।
This contact is already in use.|এই যোগাযোগের তথ্য ইতোমধ্যে ব্যবহৃত হয়েছে।
Incorrect doctor credentials.|চিকিৎসকের লগইন তথ্য সঠিক নয়।
Doctor account created|চিকিৎসকের অ্যাকাউন্ট তৈরি হয়েছে
Unable to create a local account. Use localhost or HTTPS.|স্থানীয় অ্যাকাউন্ট তৈরি করা যায়নি। লোকালহোস্ট অথবা HTTPS ব্যবহার করুন।
Unable to sign in. Use localhost or HTTPS.|লগইন করা যায়নি। লোকালহোস্ট অথবা HTTPS ব্যবহার করুন।
BM&DC verification pending|বিএমডিসি যাচাই অপেক্ষমাণ
Not set|নির্ধারিত নয়
Professional profile not completed.|পেশাগত প্রোফাইল সম্পূর্ণ হয়নি।
No linked patients|কোনো সংযুক্ত রোগী নেই
Prescriptions require a linked patient and a verified backend.|প্রেসক্রিপশন দিতে সংযুক্ত রোগী এবং যাচাইকৃত ব্যাকএন্ড প্রয়োজন।
`;
  const chatUI = `
You|আপনি
Sebu is typing|সেবু লিখছে
Sebu conversation|সেবুর কথোপকথন
Care Assistant · Demo|স্বাস্থ্য সহায়ক · নমুনা
Ready to help|সহায়তার জন্য প্রস্তুত
Try asking Sebu|সেবুকে প্রশ্ন করুন
Message Sebu…|সেবুকে বার্তা লিখুন…
Message Sebu|সেবুকে বার্তা লিখুন
Send message|বার্তা পাঠান
Enter to send · Shift + Enter for a new line|পাঠাতে Enter · নতুন লাইনের জন্য Shift + Enter
Demo assistant · Not medical advice|নমুনা সহায়ক · চিকিৎসা পরামর্শ নয়
Minimize Sebu|সেবু ছোট করুন
Open Sebu|সেবু খুলুন
`;
  global.SebaBanglaStrings = [pairs, extra, expanded, dialogs, doctorAuth, chatUI];
})(window);
