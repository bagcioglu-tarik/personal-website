# Kişisel Web Sitesi

[English](README.md) | **Türkçe**

React ve Vite ile geliştirilmiş, Türkçe ve İngilizce destekli, tek sayfalık kişisel portfolyo sitesi.

## Özellikler

- **İki dil (TR / EN):** İlk açılışta tarayıcı diline göre seçilir.
- **Açık / koyu tema**
- **Kalıcı tercihler:** Dil ve tema seçimi `localStorage` içinde saklanır.
- **Duyarlı (responsive) tasarım**

## Kullanılan Teknolojiler

React, Vite, Tailwind CSS, shadcn, TanStack Query, Axios

## Kurulum

Node.js gereklidir (20.19+, 22.13+ veya 24+).

1. Bağımlılıkları yükleyin:

   ```bash
   npm install
   ```

2. Proje kök dizininde bir `.env` dosyası oluşturup Reqres API anahtarınızı ekleyin:

   ```
   VITE_REQRES_API_KEY=anahtariniz
   ```

3. Geliştirme sunucusunu başlatın:

   ```bash
   npm run dev
   ```

### Temsili Veri Akış Diagramı

```mermaid
graph LR
A((Start)) -->B{Dil?}-- EN --> C([EN Mock Data])
A --> G{Renk?}
B-- TR --> D([TR Mock Data])
C --> E[Axios] -- POST --> I([Reqres API])
I -- Response --> E --> F((Uygulama))
G -- Açık/Koyu --> H([Görsel Değişiklik]) --> F
D --> E
```

