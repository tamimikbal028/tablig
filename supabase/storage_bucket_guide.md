# Supabase Storage Bucket ও Policy তৈরির নির্দেশিকা (ছবি আপলোডের জন্য)

ইউজাররা **"ভুল সংশোধন / পরামর্শ"** ফর্মের সাথে একাধিক ছবি (স্ক্রিনশট) আপলোড করতে চাইলে Supabase-এ নিচের ধাপগুলো অনুসরণ করে একটি Storage Bucket তৈরি করতে হবে:

---

## ধাপ ১: ম্যানুয়ালি Bucket তৈরি করুন
1. আপনার **Supabase Dashboard**-এ যান এবং বাম পাশের মেনু থেকে **Storage** ওপেন করুন।
2. **New bucket** বাটনে ক্লিক করুন।
3. নিচের তথ্যগুলো দিন:
   - **Name of bucket:** `feedback-images`
   - **Public bucket:**
     - **ON (সুবিধাজনক):** টেবিল (`feedback_submissions`) থেকে সরাসরি ছবির লিংকে ক্লিক করে দেখতে চাইলে এটি **ON** রাখুন। (প্রতিটি ফাইলের নাম র‍্যান্ডম UUID দিয়ে সেভ হবে।)
     - **OFF (অতিরিক্ত প্রাইভেসি):** শুধু আপনি নিজে Supabase Dashboard → Storage থেকে ফাইল দেখতে চাইলে **OFF** রাখুন।
4. **(ঐচ্ছিক কিন্তু নিরাপদ) Additional configuration:**
   - **Restrict file size:** `5 MB` (বা `5242880` bytes)
   - **Allowed MIME types:** `image/jpeg, image/png, image/webp`
5. **Create bucket** / **Save** বাটনে ক্লিক করুন।

---

## ধাপ ২: ছবি আপলোডের জন্য Storage Policy যোগ করুন (UI দিয়ে — খুবই জরুরি)
নতুন bucket তৈরি করার পর সাধারণ ভিজিটররা যেন ছবি আপলোড করতে পারে সেজন্য `feedback-images` বাকেটে একটি **INSERT** পলিসি দিতে হবে (নাহলে আপলোড করার সময় `row-level security policy` এরর আসবে):

1. Supabase Dashboard-এ **Storage → Policies**-এ যান।
2. সেখানে **`OBJECTS`** (অথবা `storage.objects`) অংশে থাকা `feedback-images` বাকেটের পাশে **New policy** বাটনে ক্লিক করুন *(উপরের `BUCKETS` অংশে নয়)*।
3. **"For full customization"** অপশনটি সিলেক্ট করুন।
4. নিচের ৪টি ঘর মিলিয়ে নিন:
   - **Policy name:** `Allow public feedback image uploads`
   - **Allowed operation:** শুধুমাত্র **`INSERT`**-এ টিক দিন (`SELECT`, `UPDATE`, `DELETE` আনচেক রাখুন)।
   - **Target roles:** **`anon`** এবং **`authenticated`** সিলেক্ট করুন *(শুধু `authenticated` রাখলে সাধারণ ভিজিটররা আপলোড করতে পারবে না)*।
   - **Policy definition (`WITH CHECK`):** `bucket_id = 'feedback-images'` লিখুন *(খেয়াল রাখুন: এটি **`WITH CHECK`** ঘরে থাকবে, `USING` ঘরে নয়)*।
5. **Review** → **Save policy** বাটনে ক্লিক করুন।

---

## ধাপ ৩: `.env.local` (এবং Cloudflare Pages)-এ Key বসান
Supabase Dashboard → **Project Settings → API** থেকে তথ্যগুলো নিয়ে প্রজেক্টের `.env.local` ফাইলে বসান:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

- **Cloudflare Pages (`tablig.pages.dev`)-এর জন্য:** যদি GitHub থেকে অটো-ডিপ্লয় করেন, তাহলে Cloudflare Pages → **Settings → Environment variables**-এও এই ২টি ভেরিয়েবল যোগ করে পুনরায় ডিপ্লয় করবেন।
