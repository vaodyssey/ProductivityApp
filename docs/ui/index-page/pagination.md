# Pagination

## Purpose

- Indicates the current active section (Buddy, TaskList)
- Allows user to navigate seamlessly between the sections (with button clicks)

## Location of use

- Right under `progress-buddy.tsx > TaskList > HorizontalSwiper`

## Description

- Has 2 left and right buttons on both sides that triggers the `HorizontalSwiper` to scroll to the target position
- Between these buttons contains the label of the current screen. Its text value should be accessed via the page's key.
  - In this example, the text value is: labels["mascot"] or labels["todo-list"]

<blockquote>

```tsx
const labels = [
  { key: "mascot", text: "My Buddy" },
  { key: "todo-list", text: "My Task" },
];
```

</blockquote>

- Its label should be updated based on the position of the `HorizontalSwiper`

## Technical notes

- A component added to `components\horizontal-swiper` folder.
- It should be bundled inside the existing `components\horizontal-swiper\HorizontalSwiper.tsx` component, right underneath the `ScrollView`.
