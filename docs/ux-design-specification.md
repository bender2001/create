# telegram clone UX Design Specification

_Created on 2025-11-04 by BMad_
_Generated using BMad Method - Create UX Design Workflow v1.0_

---

## Executive Summary

**Project:** Open-source, feature-complete Telegram clone optimized for USA market with performance-first architecture (<100ms latency). Multi-platform (web, desktop, mobile) messaging platform with complete feature parity including 1-on-1 messaging, groups (200 members), channels (unlimited subscribers), media sharing, cloud sync, and self-hosting capability.

**Target Users:**
- Primary: Privacy-conscious individuals and technical professionals (ages 18-45) - developers, remote workers, privacy advocates seeking transparent, auditable platforms
- Secondary: Enterprise organizations requiring HIPAA/SOC2-compliant self-hosted messaging with data sovereignty

**Key Differentiators:** 100% open-source, performance leadership (<100ms latency), USA infrastructure optimization, self-hosting ready, modern tech stack (React, NestJS, PostgreSQL)

**Platform Scope:** Web (responsive), Desktop (Electron - Windows/Mac/Linux), Mobile (React Native - iOS/Android)

---

## 1. Design System Foundation

### 1.1 Design System Choice

**Selected Approach:** Custom Design System built with styled-components

**Rationale:**
- **Pixel-Perfect Telegram Replication:** Complete control to match Telegram's UX exactly without working around design system opinions
- **Performance Optimization:** Zero unnecessary code - only components actually needed, optimized for <2s load time and <100ms message delivery
- **styled-components Integration:** Perfect fit with existing tech stack (React + Vite + styled-components per config)
- **Bundle Size Control:** Build only what's needed, no bloated dependencies (compare to MUI's 91.7KB)
- **Accessibility Ownership:** Implement WCAG 2.1 Level AA compliance deliberately with full understanding
- **Platform-Specific Optimization:** Easily adapt components for React Native (mobile) and Electron (desktop) while sharing design tokens

**Component Development Strategy:**
- Start with Telegram's existing components as visual reference
- Build using styled-components with theme provider for consistency
- Share design tokens (colors, spacing, typography) across web/mobile/desktop
- Implement accessibility from the ground up (ARIA labels, keyboard nav, focus management)
- Optimize each component for performance (lazy loading, memoization, virtual scrolling where needed)

**Trade-off Accepted:** More upfront development effort vs. long-term control, performance, and Telegram-authentic UX

**What We'll Build:**
- Core primitives: Button, Input, Avatar, Badge, Card, Modal, Dropdown
- Messaging-specific: MessageBubble, ChatList, ChatListItem, MessageInput, MediaViewer
- Layout: ThreeColumnLayout (desktop), MobileLayout, NavigationBar, Sidebar
- Advanced: VirtualizedList, InfiniteScroll, FileUploader, VideoPlayer
- Total estimated: 35-40 custom components

---

## 2. Core User Experience

### 2.1 Defining Experience

**Primary User Action:** Send/receive messages in real-time with instant delivery (<100ms latency)

**What Must Be Effortless:** Messaging feels instantaneous - noticeably faster than current Telegram

**Critical Success Factor:** The chat interface and message delivery speed - users should FEEL the performance advantage through responsive interactions, smooth animations, and zero perceived lag

**UX Reference Model:** Telegram's proven UX patterns (chat list with unread counts, message bubbles with status indicators, familiar navigation) adapted for each platform's native patterns (web, desktop, mobile)

**Desired Emotional Response:**
- **Fast and Responsive** - "Wow, messages appear instantly!" - Performance is perceptible and delightful
- **Confident and Secure** - "I trust this because it's open-source" - Transparency builds confidence
- **Familiar and Comfortable** - "I already know how to use this" - Zero learning curve for Telegram users
- **Empowered** - "I have control" - Self-hosting capability and transparency give users agency

### 2.2 Inspiration Analysis

**Primary UX Reference:** Telegram

**What Telegram Does Exceptionally Well:**

1. **Speed-Focused Design** - Every interaction feels instant: message delivery, navigation, media loading, sync across devices
2. **Clean Information Hierarchy** - Despite massive feature set, the interface stays uncluttered with core functions accessible and advanced settings organized
3. **Familiar Chat Patterns** - Three-panel layout (desktop): chat list | messages | info sidebar; Mobile: bottom navigation with chat list primary
4. **Visual Consistency** - Recognizable blue accent color (#2AABEE) for CTAs, clean white/gray backgrounds, consistent iconography
5. **Customization Without Complexity** - Users can theme everything (chat backgrounds, accent colors) without overwhelming the base experience
6. **Performance Perception** - Animations are smooth (60fps), transitions are quick, loading states are minimal
7. **Cross-Platform Consistency** - Same mental model across web, desktop, mobile with platform-appropriate adaptations

**Recent Telegram Design Updates (2025):**
- Liquid Glass design (transparent/frosted elements with refraction effects) - modern, premium feel
- Enhanced customization (profile colors, gift backdrops, themes)
- Streamlined settings access

**UX Patterns to Replicate:**
- Three-panel desktop layout for efficient information display
- Message bubble design with clear sender/timestamp/status
- Chat list with preview, timestamp, unread badges
- Swipe gestures (mobile) for quick actions (reply, delete, pin)
- Long-press context menus across platforms
- Bottom sheet modals (mobile) vs traditional modals (desktop)
- Smooth page transitions and element animations
- Progressive disclosure (simple by default, advanced options tucked away)

**Key Directive:** Match Telegram's proven UX patterns exactly, but make performance perceptibly better through smoother animations, faster load times, and instant message delivery (<100ms vs Telegram's 200-500ms)

---

## 3. Visual Foundation

### 3.1 Color System

**Design Decision:** Using Telegram's exact color palette for authentic clone experience

**Primary Colors:**
- **Telegram Blue:** `#2AABEE` - Primary brand color, CTAs, active states, links
- **Dark Blue:** `#229ED9` - Hover states, pressed states
- **Light Blue:** `#6EC9F2` - Backgrounds, subtle highlights

**Semantic Colors:**
- **Success/Online:** `#4DCD5E` - Online status, success messages
- **Error/Destructive:** `#E53935` - Error states, delete actions, warnings
- **Warning:** `#FF9800` - Alert states, important notices
- **Info:** `#2AABEE` - Informational messages (uses primary blue)

**Neutral Palette (Light Mode):**
- **Background Primary:** `#FFFFFF` - Main background
- **Background Secondary:** `#F4F4F5` - Chat list background, secondary surfaces
- **Background Tertiary:** `#E8E8E8` - Dividers, borders, subtle backgrounds
- **Surface:** `#FFFFFF` - Cards, panels, modals
- **Border:** `#DADCE0` - Subtle borders, dividers

**Text Colors (Light Mode):**
- **Text Primary:** `#000000` - Main content, headings
- **Text Secondary:** `#707579` - Secondary information, timestamps, captions
- **Text Tertiary:** `#AAAAAA` - Disabled states, placeholder text
- **Text Inverse:** `#FFFFFF` - Text on dark backgrounds

**Dark Mode Palette:**
- **Background Primary:** `#212121` - Main dark background
- **Background Secondary:** `#181818` - Chat list background dark
- **Background Tertiary:** `#2B2B2B` - Cards, elevated surfaces
- **Surface Dark:** `#1E1E1E` - Modals, panels
- **Border Dark:** `#353535` - Borders in dark mode
- **Text Primary Dark:** `#FFFFFF` - Main content in dark mode
- **Text Secondary Dark:** `#AAAAAA` - Secondary text in dark mode

**Message Bubble Colors:**
- **Outgoing Message:** `#EEFFDE` (light green) - Messages sent by user
- **Incoming Message:** `#FFFFFF` - Messages received
- **Outgoing Dark Mode:** `#2B5278` - User messages in dark mode
- **Incoming Dark Mode:** `#182533` - Received messages in dark mode

**Interactive States:**
- **Hover:** 8% opacity overlay of primary color
- **Pressed:** 12% opacity overlay
- **Focus Ring:** `#2AABEE` with 2px outline, 2px offset
- **Disabled:** 40% opacity

---

### 3.2 Typography System

**Font Families:**
- **Primary:** System font stack for optimal performance and native feel
  - Web/Desktop: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
  - iOS: SF Pro
  - Android: Roboto
- **Monospace:** `"SF Mono", Monaco, "Cascadia Code", "Courier New", monospace` (for code snippets, technical data)

**Type Scale:**
- **H1 (Page Titles):** 28px / 700 weight / 1.2 line-height
- **H2 (Section Headers):** 20px / 600 weight / 1.3 line-height
- **H3 (Subsections):** 17px / 600 weight / 1.4 line-height
- **Body (Messages, Content):** 15px / 400 weight / 1.5 line-height
- **Small (Timestamps, Captions):** 13px / 400 weight / 1.4 line-height
- **Tiny (Labels, Meta):** 11px / 400 weight / 1.3 line-height

**Font Weights:**
- **Regular:** 400 - Body text, messages
- **Medium:** 500 - Emphasis, unread chat names
- **Semibold:** 600 - Headers, buttons, important labels
- **Bold:** 700 - Page titles, strong emphasis

---

### 3.3 Spacing & Layout System

**Base Unit:** 4px (Telegram uses 4px base grid)

**Spacing Scale:**
- **xs:** 4px - Tight spacing, icon padding
- **sm:** 8px - Small gaps, list item padding
- **md:** 12px - Default component spacing
- **lg:** 16px - Section spacing, card padding
- **xl:** 20px - Large section gaps
- **2xl:** 24px - Major section separation
- **3xl:** 32px - Page-level spacing
- **4xl:** 48px - Hero spacing

**Component Sizing:**
- **Touch Targets (Mobile):** Minimum 44x44px (Apple HIG) / 48x48px (Material)
- **Buttons (Desktop):** 36px height standard, 32px compact, 40px large
- **Input Fields:** 40px height (comfortable typing)
- **Avatars:** 40px (chat list), 28px (small), 64px (profile), 120px (large profile)
- **Icons:** 24px standard, 20px small, 28px large

**Layout Grid:**
- **Desktop:** Three-column layout (320px chat list | flexible messages | 320px info panel)
- **Tablet:** Two-column (collapsible panels)
- **Mobile:** Single column with slide-over panels

**Responsive Breakpoints:**
- **Mobile:** 0-767px
- **Tablet:** 768-1023px
- **Desktop:** 1024px+
- **Wide Desktop:** 1440px+

**Border Radius:**
- **Messages:** 12px (Telegram's signature rounded corners)
- **Cards:** 8px
- **Buttons:** 8px
- **Avatars:** 50% (circular)
- **Media Thumbnails:** 4px

**Shadows (Light Mode):**
- **Elevation 1:** `0 1px 2px rgba(0,0,0,0.08)` - Subtle cards
- **Elevation 2:** `0 2px 8px rgba(0,0,0,0.12)` - Modals, dropdowns
- **Elevation 3:** `0 8px 16px rgba(0,0,0,0.16)` - Major overlays

**Interactive Visualizations:**
- Color Theme Explorer: [ux-color-themes.html](./ux-color-themes.html)

---

## 4. Design Direction

### 4.1 Chosen Design Approach

**Design Direction:** Telegram Classic Three-Panel Desktop / Bottom Nav Mobile

**Layout Decisions:**

**Desktop (1024px+):**
- **Navigation Pattern:** Three-panel layout (Chat List 320px | Messages flexible | Info Panel 320px)
- **Content Structure:** Multi-column with collapsible panels
- **Content Organization:** List-based chat list, message bubbles in conversation

**Tablet (768-1023px):**
- **Navigation Pattern:** Two-panel with collapsible info panel
- **Content Structure:** Chat list + messages, info slides over

**Mobile (<768px):**
- **Navigation Pattern:** Bottom navigation (Chats, Contacts, Calls, Settings) - iOS/Android standard
- **Content Structure:** Single column, full-screen chat view
- **Content Organization:** Stack-based navigation

**Hierarchy Decisions:**
- **Visual Density:** Balanced - comfortable spacing without waste
- **Header Emphasis:** Subtle - clean headers without heavy weight
- **Content Focus:** Message-centric - conversations are the star

**Interaction Decisions:**
- **Primary Action Pattern:** Floating action button (mobile), inline buttons (desktop)
- **Information Disclosure:** Progressive - simple by default, advanced options hidden
- **User Control:** Flexible - power users get shortcuts and advanced options

**Visual Style Decisions:**
- **Weight:** Minimal to balanced - clean, not cluttered
- **Depth Cues:** Subtle elevation - shadows for modals/dropdowns, flat for most surfaces
- **Border Style:** Subtle borders (#DADCE0) for separation, rounded corners (8-12px)

**Rationale:** Telegram's UX is proven with 900M+ users. Three-panel desktop layout maximizes information density for power users while keeping focus on messages. Bottom navigation on mobile aligns with iOS/Android platform conventions. Performance advantage comes from smoother animations and faster message delivery, not UX reinvention.

**Interactive Mockups:**
- Design Direction Showcase: [ux-design-directions.html](./ux-design-directions.html)

---

## 5. User Journey Flows

### 5.1 Critical User Paths

**Journey 1: New User Onboarding & First Message (UX Details)**

**Screen 1: Registration Start**
- **UI State:** Welcome screen with phone number input field (auto-focused)
- **Visual Elements:** Telegram logo, "Welcome" heading, country code dropdown (auto-detected), phone input
- **Animations:** Fade-in welcome screen (300ms), slide-up keyboard (mobile)
- **Interaction:** User enters phone number → real-time formatting (e.g., +1 (234) 567-8900)
- **Feedback:** "Continue" button enables when valid phone entered (color transition from gray to #2AABEE)
- **Error States:** Invalid phone → red border, "Please enter a valid phone number" below input

**Screen 2: SMS Verification**
- **UI State:** 6-digit code input (auto-focuses first digit)
- **Visual Elements:** "We sent a code to +1 234 567 8900" message, 6 separate input boxes
- **Animations:** Slide transition from Screen 1 (400ms), digit boxes slide in sequentially
- **Interaction:** Auto-advance to next box on digit entry, auto-submit when 6th digit entered
- **Feedback:** Correct code → green checkmark animation (500ms), auto-advance to next screen
- **Error States:** Wrong code → shake animation (400ms), boxes turn red briefly, "Invalid code" message
- **Loading State:** Verifying spinner in last digit box

**Screen 3: Profile Setup**
- **UI State:** Profile creation form with optional skip
- **Visual Elements:** Avatar upload (circular), username input, display name input, "Skip" link, "Continue" button
- **Animations:** Fade-in from verification (300ms), avatar upload shows crop modal with zoom slider
- **Interaction:**
  - Avatar tap → file picker or camera (mobile) → crop interface with pinch-to-zoom
  - Username input → real-time availability check (debounced 500ms) → green checkmark or "Taken" message
- **Feedback:** Profile photo upload → progress circle around avatar, completion checkmark
- **Success State:** "Save" button active when username valid → ripple effect on tap

**Screen 4: Contact Discovery**
- **UI State:** "Find your friends" screen with contact permission request
- **Visual Elements:** Illustration, "Allow contacts" button, "Skip" option
- **Animations:** Permission grant → loading spinner → contact list slides up from bottom
- **Interaction:** Matched contacts appear with "Invite" button for non-users
- **Feedback:** Contact sync progress bar (if >100 contacts), "Found 5 friends!" success message
- **Empty State:** "No contacts found yet" with "Invite friends" CTA

**Screen 5: Chat List (First Experience)**
- **UI State:** Main chat list (may be empty if no contacts matched)
- **Visual Elements:** Header "Chats", search bar, FAB "New Message" (bottom right, mobile)
- **Animations:** Fade-in chat list, pulsing hint on FAB (first 3 seconds only)
- **Empty State:** "Start messaging!" illustration, "New Message" button centered
- **Interaction:** Tap contact → chat screen slides in from right (mobile) or opens in center panel (desktop)

**Screen 6: First Message Sent**
- **UI State:** Empty chat with message input focused
- **Visual Elements:** Contact avatar/name in header, empty message area, input field with placeholder "Message"
- **Animations:** Keyboard slides up (mobile, 250ms), input field gains focus ring
- **Interaction:**
  - User types → typing indicator sent to recipient after 500ms delay
  - User sends → message bubble appears with slide-in animation from bottom-right (200ms)
  - Optimistic UI: message shows immediately with single checkmark (sending)
- **Feedback Timeline:**
  - 0ms: Message appears with ✓ (sent to server)
  - ~50ms: Double ✓ (delivered to recipient)
  - When read: Double ✓ turns blue/green
- **Success Animation:** Send button briefly scales (1.1x) and returns (150ms)

**Journey 2: Creating Private Group (UX Details)**

**Screen 1: New Group Flow**
- **UI State:** Modal (desktop) or full-screen (mobile) "New Group" wizard
- **Visual Elements:** Step 1: "Add members" with contact list (multi-select checkboxes)
- **Animations:** Modal slides down from top (desktop, 300ms), full-screen slides from right (mobile)
- **Interaction:**
  - Search contacts in real-time (instant filter, no delay)
  - Selected contacts show as chips below search with X to remove
  - Selected count badge in header "3 selected"
- **Feedback:** Checkmark animation when contact selected (150ms bounce)
- **Validation:** "Next" button disabled until at least 1 contact selected

**Screen 2: Group Settings**
- **UI State:** Step 2: Group name, photo, privacy settings
- **Visual Elements:** Avatar upload area, "Group name" input (auto-focused), Privacy toggle (Public/Private)
- **Animations:** Slide transition from Step 1 (300ms)
- **Interaction:**
  - Privacy toggle → smooth slide animation between states (200ms)
  - "Private" shows description: "Only members can see group"
  - "Public" shows username input field with availability check
- **Feedback:** Group photo upload → preview appears with edit/remove buttons
- **Validation:** "Create Group" active when name provided (minimum 1 character)

**Screen 3: Group Created Success**
- **UI State:** Chat view of newly created group
- **Visual Elements:** System message "You created the group", group info panel visible
- **Animations:**
  - Success checkmark animation (large, 600ms scale + fade)
  - Confetti burst (800ms, subtle)
  - System message fades in (300ms)
  - Member notifications sent animation (avatars fly to top, 400ms each)
- **Interaction:** Group immediately ready for messaging
- **Feedback:** "Group created!" toast (3s auto-dismiss), all members get notification

**Journey 3: Sending Message with Media (UX Flow)**

**Action: User Attaches File**
- **Trigger:** Click attach button (paperclip icon) or drag file over chat
- **UI Response:** File picker opens OR drag overlay appears ("Drop file to send")
- **Animations:**
  - Drag overlay fades in (150ms) with pulsing border
  - File selected → preview modal slides up from bottom (300ms)

**Screen: Media Preview & Send**
- **UI State:** Modal showing file preview with caption input
- **Visual Elements:**
  - Large preview (image/video thumbnail, file icon for docs)
  - Caption input below preview
  - "Send" button (bottom right)
  - File info: filename, size, type
- **Animations:**
  - Image loads with blur-to-clear progressive enhancement (500ms)
  - Video shows first frame as thumbnail
- **Interaction:** User can add caption, crop image, or cancel
- **Feedback:**
  - Image: Zoom/pan gestures enabled
  - Video: Play preview button

**Action: User Sends Media**
- **UI Response:** Modal dismisses (slide down, 250ms)
- **Optimistic UI:** Message bubble appears immediately with:
  - Blurred thumbnail (instant)
  - Upload progress circle overlay (0-100%)
  - Single checkmark (sending)
- **Upload Progress:**
  - 0-100%: Progress circle animates smoothly (60fps)
  - Thumbnail gradually sharpens as upload completes
  - Time remaining estimate shown for large files (>50MB)
- **Success State:**
  - Progress circle completes → checkmark animation (200ms)
  - Thumbnail becomes fully sharp
  - Double checkmark (delivered)
- **Error State:**
  - Progress circle turns red
  - "Failed to send. Tap to retry" message appears
  - Shake animation on bubble (300ms)

**Recipient Experience:**
- **Notification:** Push notification with sender name + "Photo" or "Video" or filename
- **UI Update:** New message slides into chat (200ms from bottom)
- **Media Loading:**
  - Thumbnail appears instantly (cached from CDN)
  - Full resolution loads progressively on tap
  - Video: Thumbnail → play button → streaming playback (adaptive quality)

**Journey 4: Real-Time Sync Across Devices (UX Flow)**

**Scenario: User Edits Message on Phone**
- **Action:** Long-press message → "Edit" from context menu
- **UI Response (Phone):**
  - Message bubble highlights (blue border pulse, 300ms)
  - Input field populates with message content
  - "Save" replaces "Send" button (color morph animation)
- **Edit Interaction:**
  - User modifies text
  - "Save" button enabled when changed
  - Cancel button appears
- **Save Animation:**
  - Message bubble briefly flashes (200ms)
  - "edited" label fades in next to timestamp
  - Ripple effect from edit point (300ms)

**Sync to Desktop (Real-time):**
- **Latency Target:** <50ms from save on phone to update on desktop
- **Desktop UI Response:**
  - Existing message bubble subtly highlights (blue tint, 150ms)
  - Text content morphs to new text (smooth transition, not instant replace)
  - "edited" label fades in (200ms)
  - If user is scrolled to that message: smooth scroll-into-view
- **Notification:** Desktop shows subtle badge bounce if window not focused

**Sync to Web (Real-time):**
- **Simultaneous Update:** Same <50ms latency
- **Web UI Response:** Identical animation to desktop
- **Sound:** Optional subtle "pop" sound if notifications enabled

**Journey 5: Channel Post with Scheduled Publishing (UX Flow)**

**Screen: Channel Post Composer (Admin)**
- **UI State:** Full-screen composer (mobile) or modal (desktop)
- **Visual Elements:**
  - Rich text input (auto-expanding)
  - Media attachment area
  - "Send Now" vs "Schedule" button toggle
  - Preview panel showing how post will look
- **Animations:**
  - Composer slides up from bottom (mobile, 350ms)
  - Preview updates in real-time as user types (debounced 300ms)

**Action: User Selects "Schedule"**
- **UI Response:** Date/time picker appears below input
- **Visual Elements:**
  - Calendar view with today highlighted
  - Time picker (hours : minutes, AM/PM or 24h based on locale)
  - "Scheduled for" preview text
- **Interaction:**
  - Date tap → selected date highlights (#2AABEE background)
  - Time scroll → smooth native picker (iOS style) or dropdown (web)
- **Validation:** Cannot schedule for past time → error shake if attempted

**Action: Confirm Schedule**
- **UI Response:**
  - Success animation: Checkmark (500ms)
  - "Post scheduled for [date/time]" toast (3s)
  - Post appears in "Scheduled Posts" list with clock icon
- **Scheduled Post UI:**
  - Grayed out post in channel feed (visible to admins only)
  - Clock icon + scheduled time
  - Edit/Cancel buttons on hover/long-press
- **Sync:** Scheduled post visible on all admin devices immediately (<50ms)

**At Scheduled Time:**
- **Publishing Animation:**
  - Post loses gray overlay (fade out, 300ms)
  - Slide-in from pending area to main feed (400ms)
  - Brief highlight pulse (#2AABEE, 600ms)
- **Subscriber Notification:** Push notifications sent to all subscribers
- **Statistics Start:** View count begins incrementing as subscribers see post

---

## 6. Component Library

### 6.1 Component Strategy

**Total Components:** 45 custom components built with styled-components

**Component Categories:**
- Core Primitives: 15 components
- Messaging-Specific: 12 components
- Layout: 8 components
- Advanced: 10 components

**Shared Across Platforms:**
- Design tokens (colors, spacing, typography) shared via theme provider
- Web: styled-components
- Mobile: styled-components/native (React Native)
- Desktop: Same as web (Electron renders React)

---

### 6.2 Core Primitives (15 components)

| Component | Purpose | Key States | Variants |
|-----------|---------|------------|----------|
| **Button** | Primary user actions | default, hover, active, disabled, loading | primary, secondary, destructive, icon-only |
| **Input** | Text entry | default, focus, error, disabled | text, textarea, search, phone |
| **Avatar** | User/group/channel images | loaded, loading, fallback (initials) | 28px, 40px, 64px, 120px |
| **Badge** | Counts and indicators | default, pulsing (new) | number, dot, status (online/offline) |
| **Modal** | Overlays and dialogs | open, closing, backdrop | small, medium, full-screen (mobile) |
| **Dropdown** | Menus and selects | open, closed, hover | standard menu, select input |
| **Checkbox** | Multi-select | unchecked, checked, indeterminate, disabled | standard, with label |
| **Radio** | Single select | unchecked, checked, disabled | standard, button style |
| **Toggle** | Boolean settings | off, on, disabled | standard (iOS style) |
| **Icon** | Visual indicators | default | 20px (small), 24px (standard), 28px (large) |
| **Tooltip** | Contextual help | hidden, visible | top, bottom, left, right |
| **Spinner** | Loading states | spinning | small, medium, large, inline |
| **ProgressBar** | Upload/download progress | 0-100% | linear (bar), circular (around element) |
| **Divider** | Visual separation | default | horizontal, vertical, with text |
| **Tabs** | Content switching | default, active, hover | horizontal, vertical |
| **Toast** | Temporary notifications | entering, visible, exiting | success, error, warning, info |

---

### 6.3 Messaging-Specific Components (12 components)

| Component | Purpose | Key States | Special Features |
|-----------|---------|------------|------------------|
| **MessageBubble** | Display message content | default, edited, deleted, selected | Incoming/outgoing styling, tail on first message, media support |
| **ChatListItem** | Conversation preview | default, hover, active, unread | Avatar, name, preview text, timestamp, unread badge, pinned indicator |
| **ChatList** | Container for chats | loading, empty, populated | Virtual scrolling (react-window), infinite scroll, search filter |
| **MessageInput** | Compose messages | default, focused, disabled, sending | Auto-expand textarea, emoji picker, attach menu, voice record |
| **TypingIndicator** | Show who's typing | hidden, visible, multiple users | Animated dots, shows user name(s), auto-hide after 5s |
| **MessageStatus** | Delivery confirmation | sent, delivered, read, failed | Single ✓, double ✓✓, colored ✓✓ (read), error icon |
| **MediaViewer** | Full-screen media view | opening, open, closing | Image zoom/pan, video playback, swipe between media, download option |
| **VoiceMessagePlayer** | Play voice messages | idle, loading, playing, paused | Waveform visualization, scrubbing, playback speed (1x, 1.5x, 2x) |
| **FilePreview** | Document message display | default, downloading, downloaded | File icon by type, filename, size, progress, open/download buttons |
| **ReplyPreview** | Show replied message | default, tap to scroll | Original message preview, sender name, dismiss button |
| **ForwardIndicator** | Forwarded message label | default | "Forwarded from [name]" with chevron icon |
| **EditedIndicator** | Edited message label | default | "edited" in small italic text |

---

### 6.4 Layout Components (8 components)

| Component | Purpose | Responsive Behavior | Key Features |
|-----------|---------|---------------------|--------------|
| **ThreeColumnLayout** | Desktop main layout | Desktop only (1024px+) | Chat list 320px, messages flex, info 320px, collapsible panels |
| **TwoColumnLayout** | Tablet layout | 768-1023px | Chat list + messages, info panel slides over |
| **MobileLayout** | Mobile container | <768px | Single column, stack navigation, bottom nav |
| **NavigationBar** | Top bar navigation | Adapts per platform | Back button, title, action buttons (search, call, more) |
| **BottomNavigation** | Mobile tab bar | Mobile only | 4 tabs: Chats, Contacts, Calls, Settings with badges |
| **Sidebar** | Left panel (chat list) | Collapsible on tablet/mobile | Search, filter, new chat FAB, scrollable list |
| **InfoPanel** | Right panel (profile/group info) | Collapsible, slides over on mobile | Profile header, info sections, media gallery, settings |
| **Header** | Context-aware headers | Responsive height/layout | Chat header (avatar, name, status), Settings header, Channel header |

---

### 6.5 Advanced Components (10 components)

| Component | Purpose | Performance Considerations | Technical Details |
|-----------|---------|---------------------------|-------------------|
| **VirtualizedMessageList** | Render 50K+ messages | Only renders visible messages + buffer | react-window, 30px average message height, dynamic sizing |
| **InfiniteScroll** | Pagination wrapper | Load more on scroll threshold | Bi-directional (top for history, bottom for new), 50 messages per page |
| **FileUploader** | 2GB file uploads | Chunked multipart upload | 10MB chunks, parallel upload (4 concurrent), resume support, progress per chunk |
| **VideoPlayer** | Streaming video playback | Adaptive bitrate streaming | HLS/DASH support, quality selector (1080p/720p/480p), scrubbing, fullscreen |
| **ImageCropper** | Profile photo editing | Canvas-based rendering | Zoom slider, pinch-to-zoom (mobile), aspect ratio lock (1:1), max 512x512 output |
| **ContactPicker** | Multi-select contacts | Virtual scrolling for 1000+ contacts | Search filter (instant), selected chips, "Select All" option, selected count |
| **DateTimePicker** | Schedule posts | Native pickers on mobile | Calendar view, time picker, timezone display, validation (no past dates) |
| **SearchResults** | Global search UI | Debounced search (300ms) | Highlight matches, group by type (messages/contacts/channels), infinite scroll results |
| **ContextMenu** | Right-click/long-press menus | Position-aware rendering | Desktop: right-click, Mobile: long-press (500ms), auto-position to stay in viewport |
| **EmptyState** | No content placeholder | Conditional rendering | Customizable icon, title, description, CTA button, different per context |

---

### 6.6 Component Accessibility Requirements

**All Components Must Include:**
- **Keyboard Navigation:** Tab order, Enter/Space activation, Escape to close
- **ARIA Labels:** Descriptive labels for screen readers (aria-label, aria-labelledby)
- **Focus Management:** Visible focus indicators (2px #2AABEE outline, 2px offset)
- **Color Contrast:** 4.5:1 minimum for text, 3:1 for UI components (WCAG AA)
- **Touch Targets:** Minimum 44x44px (mobile), 36x36px (desktop)
- **Screen Reader Announcements:** aria-live regions for dynamic content (new messages, typing)
- **Reduced Motion:** Respect prefers-reduced-motion for animations

**Component-Specific Accessibility:**
- **MessageBubble:** role="article", aria-label="Message from [name] at [time]"
- **ChatListItem:** role="button", aria-label="Chat with [name], [unread count] unread"
- **MessageInput:** aria-label="Message input", aria-describedby for character count
- **Modal:** Focus trap, Escape to close, aria-modal="true", return focus on close
- **Dropdown:** role="menu", arrow key navigation, type-ahead search

---

## 7. UX Pattern Decisions

### 7.1 Consistency Rules

**Pattern 1: Button Hierarchy**

- **Primary Action:** Filled button (#2AABEE background, white text) - "Send", "Create", "Save"
- **Secondary Action:** Outlined button (transparent background, #2AABEE border and text) - "Cancel", "Back"
- **Tertiary Action:** Text button (no border, #2AABEE text) - "Skip", "Learn More"
- **Destructive Action:** Red filled button (#E53935 background, white text) - "Delete", "Block", "Leave Group"
- **Icon-Only:** Circular or square icon buttons (transparent, hover to #F4F4F5) - Toolbar actions, menu triggers

**Rationale:** Clear visual hierarchy - filled primary stands out without being aggressive, works across light and dark modes

---

**Pattern 2: Feedback Patterns**

**Toast Notifications:**
- **Success:** Green toast (#4DCD5E background, white text) slides from top, auto-dismisses in 3s
  - Examples: "Message sent", "Group created", "Settings saved"
- **Error:** Red toast (#E53935 background, white text) slides from top, stays 5s or manual dismiss
  - Examples: "Failed to send", "Connection lost", "Invalid input"
- **Warning:** Orange toast (#FF9800 background, white text), 4s auto-dismiss
  - Examples: "Storage almost full", "Slow connection"
- **Info:** Blue toast (#2AABEE background, white text), 3s auto-dismiss
  - Examples: "New update available", "Connected to WiFi"

**Loading States:**
- **In-Context:** Spinner inside button during action (button disabled, spinner replaces text)
- **Page Load:** Skeleton screens (gray placeholder content while loading)
- **Inline:** Small spinner next to updating element (e.g., message status checking)
- **Overlay:** Full-page spinner only for critical operations (initial app load, authentication)

**Rationale:** Non-blocking toasts let users continue working, contextual loading states show exactly what's happening

---

**Pattern 3: Form Patterns**

- **Label Position:** Floating labels - label inside input, floats above on focus/fill
- **Required Fields:** No asterisks, all fields assumed required unless marked "(optional)"
- **Validation Timing:** On blur (when user leaves field) + on submit (prevents premature errors)
- **Error Display:** Red border on input (#E53935) + error message below in red text
- **Success Indication:** Green border (#4DCD5E) + checkmark icon when valid (e.g., username available)
- **Help Text:** Gray caption text below input (#707579), always visible for important context
- **Input States:**
  - Default: Border #DADCE0
  - Focus: Border #2AABEE, label floats up and turns blue
  - Error: Border #E53935, label turns red, error message appears
  - Disabled: Background #F4F4F5, text #AAAAAA, no interaction

**Rationale:** Clean, modern floating labels save vertical space, on-blur validation prevents frustration, clear visual feedback

---

**Pattern 4: Modal Patterns**

**Desktop/Tablet (1024px+):**
- **Presentation:** Centered modal with backdrop
- **Sizes:** Small (400px), Medium (600px), Large (800px) based on content
- **Dismiss:** Click backdrop, Escape key, or X button in top-right
- **Animation:** Fade-in backdrop (200ms) + scale-up modal from 0.95 to 1.0 (300ms)
- **Backdrop:** rgba(0, 0, 0, 0.5) - semi-transparent black

**Mobile (<768px):**
- **Presentation:** Bottom sheet (slides up from bottom, full-width)
- **Dismiss:** Swipe down, backdrop tap, or back button
- **Animation:** Slide-up (350ms) with spring physics (slight bounce)
- **Handle:** Visual drag handle at top of sheet

**All Platforms:**
- **Focus Management:** Auto-focus first interactive element, trap focus inside modal, return focus to trigger on close
- **Stacking:** Maximum 2 modals (e.g., settings modal → confirmation modal on top)
- **Scrolling:** Body scroll locked when modal open

**Rationale:** Platform-adaptive modals match user expectations - bottom sheets feel native on mobile, centered modals are standard on desktop

---

**Pattern 5: Navigation Patterns**

**Active State Indication:**
- **Desktop:** Active chat highlighted with #2AABEE background (entire chat list item), text turns white
- **Mobile Bottom Nav:** Active tab has #2AABEE color + filled icon
- **Settings Sidebar:** Active section with #2AABEE background

**Breadcrumb Usage:**
- None - navigation via back button and visual hierarchy (simpler, Telegram-standard)

**Back Button Behavior:**
- **Mobile:** Hardware/software back button navigates to previous screen in navigation stack
- **Desktop:** No global back button (use panel navigation, X to close modals)
- **Modals:** X button in top-right or Escape key closes modal
- **Deep Links:** Browser back works for web app (uses React Router history)

**Deep Linking:**
- Supported for all shareable content
- Format: `telegram-clone://user?id=123`, `telegram-clone://chat?id=456&msg=789`
- Opens specific chat, message, channel, or user profile
- Enables sharing links to content

**Rationale:** Stack-based mobile navigation feels native, panel highlighting on desktop is intuitive, deep linking enables content sharing

---

**Pattern 6: Empty State Patterns**

**First Use (No Content Yet):**
- **Visual:** Simple illustration (single-color #2AABEE)
- **Heading:** "Start messaging!" or context-specific (e.g., "No channels yet")
- **Description:** Brief helpful text (1 sentence)
- **CTA:** Primary button with clear action ("New Message", "Find Channels")

**No Search Results:**
- **Visual:** Magnifying glass icon (gray)
- **Heading:** "No results found"
- **Suggestion:** "Try different keywords" or "Check spelling"
- **Action:** "Clear search" button

**Cleared/Deleted Content:**
- **Visual:** No illustration (subtle)
- **Text:** "No messages here yet" (minimalist)
- **No CTA:** Not applicable

**No Media in Gallery:**
- **Visual:** Camera/image icon
- **Text:** "No photos or videos yet"
- **Suggestion:** "Share media in this chat to see it here"

**Rationale:** Contextual empty states guide users appropriately - major empty states get illustrations and CTAs, minor ones stay minimal

---

**Pattern 7: Confirmation Patterns**

**Always Confirm (Irreversible Actions):**
- Delete chat/conversation → Modal: "Delete chat with [name]?" + "Delete" (red) + "Cancel"
- Leave group → Modal: "Leave [group name]?" + explanation "You can rejoin if invited again"
- Block user → Modal: "Block [name]?" + consequence "They won't be able to message you"
- Clear history → Modal: "Delete all messages?" + warning "This cannot be undone"
- Delete account → Multi-step confirmation with password entry

**Conditional Confirm:**
- Delete message → No confirm if <5 minutes old, confirm if older (prevents accidental deletion of old messages)
- Remove group member → Confirm if removing admin role, no confirm for regular member
- Upload large file (>500MB) → Confirm "This file is large. Continue?" to prevent accidental bandwidth usage

**Never Confirm (Undo Available):**
- Archive chat → Instant action with "Undo" toast (5s to reverse)
- Mute chat → Instant with "Undo" in toast
- Pin chat → Instant, reversible action
- Mark as read → Instant, reversible

**Unsaved Changes:**
- Form with edits → "Discard changes?" modal when navigating away
- Message being typed → No warning (drafts auto-saved per chat)

**Rationale:** Balances safety with speed - confirms truly irreversible actions, undo for reversible actions reduces friction

---

**Pattern 8: Notification Patterns**

**Push Notifications (Background - App Not Active):**
- **Placement:** OS notification center (top on mobile, corner on desktop)
- **Content:** "[Sender]: [Message preview]" with sender avatar
- **Action:** Tap opens specific chat, swipe for quick reply (iOS/Android)
- **Grouping:** Multiple messages from same chat → "3 new messages from John"
- **Sound:** Customizable per chat (default notification sound, muted, custom sound)
- **Priority:**
  - Regular: Standard messages
  - High: Mentions in groups, calls
  - Silent: Typing indicators (badge update only)
- **Badge:** App icon shows total unread message count

**In-App Notifications (Foreground - App Active):**
- **Placement:** Top banner slides down from top (mobile/desktop)
- **Duration:** 3s auto-dismiss, tap to dismiss early, swipe up to dismiss
- **Content:** "[Name] sent a message" (doesn't show content for privacy when user in different chat)
- **Action:** Tap banner to open chat
- **Sound:** Subtle "pop" sound (optional, user setting)

**Badge Counts:**
- **App Icon:** Total unread count across all chats
- **Bottom Nav Tabs:** Badge dot if unread in that section (Chats tab shows number, others show dot)
- **Chat List:** Individual unread count per chat (green badge)

**Notification Settings (Per Chat):**
- All messages (default)
- Mentions only (for busy groups)
- Muted (no notifications, badge only)
- Custom notification sound selection

**Rationale:** Multi-channel notifications ensure users never miss messages while respecting their attention - grouping prevents spam, customization per chat gives control

---

**Pattern 9: Search Patterns**

**Global Search (Ctrl+K / Cmd+K):**
- **Trigger:** Auto-search as user types (debounced 300ms)
- **Search Scope:** Messages, contacts, groups, channels, media
- **Results Display:** Instant results appear in dropdown/panel below search bar while typing
- **Results Format:**
  - **Messages:** Preview with matched text highlighted in #2AABEE, sender avatar, chat name, timestamp
  - **Contacts:** Avatar, name, username, "last seen" status
  - **Channels:** Avatar, name, @username, subscriber count
  - **Media:** Thumbnail, filename, date, chat name
- **Grouping:** Results grouped by type with tab filters: All / Messages / Contacts / Channels / Media
- **Ranking:** Relevance (matched terms) + recency (newer results higher)

**Advanced Filters:**
- **Operators:** "exact phrase", from:username, in:chatname, has:image, has:video, has:file
- **Date Filters:** before:date, after:date, on:date
- **Boolean:** AND, OR, NOT
- **Saved Searches:** Bookmark complex queries

**Search Behavior:**
- **No Results:** "No results found" + "Try different keywords" suggestion + "Clear" button
- **Search History:** Last 10 searches shown when search bar focused (before typing)
- **Highlighting:** Matched terms highlighted in #2AABEE background with black text
- **Performance Target:** Results appear <500ms for 100K+ messages

**In-Chat Search (Ctrl+F in chat):**
- **Scope:** Current chat only
- **Navigation:** Next/Previous arrows to jump between matches
- **Highlight:** Matches highlighted, auto-scroll to first match

**Rationale:** Instant search feels fast and modern, debouncing prevents server overload, filters help users narrow scope, highlighting shows why results matched

---

**Pattern 10: Date/Time Patterns**

**Message Timestamps (Primary Display):**
- **Today:** Time only → "2:34 PM" or "14:34" (based on system locale)
- **Yesterday:** "Yesterday"
- **This Week:** Day name → "Monday", "Tuesday"
- **This Year:** Month + day → "Jan 15", "Dec 3"
- **Previous Years:** Full date → "Jan 15, 2024"
- **Hover/Long-press:** Full datetime tooltip → "Monday, January 15, 2025 at 2:34 PM"

**Chat List Preview Timestamps:**
- Same relative format as message timestamps
- Updates in real-time (time shown becomes "Yesterday" at midnight)

**Last Seen Status:**
- **Currently Active:** "online" (green text)
- **Recent (<5 min):** "last seen recently"
- **Today:** "last seen at 2:34 PM"
- **Yesterday:** "last seen yesterday at 3:20 PM"
- **This Week:** "last seen Monday at 11:15 AM"
- **Older:** "last seen Jan 10"
- **Privacy Setting:** "last seen a long time ago" (if user hides status)

**Scheduled Posts:**
- **Future:** "Scheduled for tomorrow at 9:00 AM"
- **Display:** Clock icon + relative time ("in 2 hours", "tomorrow at 9:00 AM")

**Timezone Handling:**
- **Display:** Always user's local timezone (detected from device)
- **Storage:** All timestamps stored as UTC in database
- **Conversion:** Convert to local timezone on display

**Date/Time Pickers (Scheduling):**
- **Mobile:** Native OS pickers (iOS wheel, Android calendar)
- **Desktop/Web:** Custom calendar + time dropdown
- **Format:** Respect system locale (12-hour US, 24-hour Europe)
- **Validation:** Cannot select past dates/times

**Relative Time Updates:**
- Messages update from "2:34 PM" to "Yesterday" at midnight (local time)
- "online" status updates to "last seen recently" after 5 minutes
- Updates happen automatically via interval (check every 60s)

**Rationale:** Hybrid approach balances scannability (relative time for recent) with precision (absolute dates for older content), hover reveals full details when needed

---

## 8. Responsive Design & Accessibility

### 8.1 Responsive Strategy

**Breakpoint System:**
- **Mobile:** 0-767px
- **Tablet:** 768-1023px
- **Desktop:** 1024px+
- **Wide Desktop:** 1440px+

**Desktop (1024px+):**
- **Layout:** Three-panel (320px chat list | flexible messages | 320px info panel)
- **Use Extra Space:** Info panel always visible, larger message bubbles (max 65% width), multi-column settings
- **Navigation:** Sidebar navigation for chats, top bar for chat actions
- **Interactions:** Hover states on all interactive elements, right-click context menus, keyboard shortcuts (Ctrl+K search, Ctrl+N new chat)
- **Typography:** Standard sizes (15px body, 20px headers)

**Tablet (768-1023px):**
- **Layout:** Two-panel (chat list + messages), info panel slides over as modal
- **Adaptation:** Info panel becomes overlay (tap avatar/name to show as bottom sheet)
- **Navigation:** Collapsible sidebar on smaller tablets (hamburger menu)
- **Touch:** Larger touch targets (44x44px minimum), tap-friendly spacing
- **Typography:** Same as desktop

**Mobile (<768px):**
- **Layout:** Single column, stack-based navigation
- **Navigation:** Bottom navigation bar (4 tabs: Chats, Contacts, Calls, Settings)
- **Collapse Strategy:**
  - Three-panel → single full-screen view per screen
  - Chat list → full screen, tap chat → messages full screen (slide-in transition)
  - Info panel → bottom sheet on tap avatar/name
- **Touch Targets:** Minimum 44x44px (Apple HIG standard), 48x48px preferred
- **Gestures:**
  - Swipe right to go back (iOS pattern)
  - Swipe left on chat item for quick actions (delete, archive, mute, pin)
  - Long-press for context menus (500ms)
  - Pull-to-refresh for message updates
- **Typography:** Same sizes (maintain readability)

**Content Adaptation Patterns:**
- **Tables:** Horizontal scroll on mobile (wrap in scrollable container)
- **Multi-column layouts:** Stack vertically on mobile
- **Large forms:** Break into multi-step wizard on mobile
- **Modals:** Full-screen on mobile, centered on desktop/tablet
- **Images:** Responsive sizing (max-width: 100%), maintain aspect ratio
- **Video:** Aspect ratio boxes prevent layout shift during load

**Performance Considerations:**
- **Images:** Serve WebP to modern browsers, JPEG fallback, responsive image sizes
- **Lazy Loading:** Images and videos load as scrolled into view
- **Virtual Scrolling:** Message lists virtualize on all platforms for 50K+ messages
- **Code Splitting:** Mobile bundle excludes desktop-only components

---

### 8.2 Accessibility Strategy

**Compliance Target:** WCAG 2.1 Level AA (legally required for US government/education/public sites, recommended for all)

**Core Requirements:**

**Color Contrast:**
- **Text:** 4.5:1 minimum ratio (normal text vs background)
- **Large Text:** 3:1 minimum ratio (18px+ or 14px+ bold)
- **UI Components:** 3:1 minimum ratio (buttons, borders, icons)
- **Verification:** All color combinations tested with contrast checker

**Keyboard Navigation:**
- **Tab Order:** Logical tab sequence through all interactive elements
- **Focus Indicators:** 2px #2AABEE outline with 2px offset, visible on all focusable elements
- **Keyboard Shortcuts:**
  - Ctrl/Cmd+K: Global search
  - Ctrl/Cmd+N: New chat
  - Escape: Close modal/dismiss overlay
  - Enter: Submit form/send message
  - Up/Down arrows: Navigate lists
  - Space: Activate buttons/checkboxes
- **Focus Traps:** Modals trap focus, return focus on close
- **Skip Links:** "Skip to content" link for screen readers

**ARIA Labels & Semantics:**
- **MessageBubble:** role="article", aria-label="Message from [name] at [time]: [content]"
- **ChatListItem:** role="button", aria-label="Chat with [name], [X] unread messages, last message [preview]"
- **MessageInput:** aria-label="Type a message", aria-describedby for character count
- **Modal:** aria-modal="true", aria-labelledby for title
- **Live Regions:** aria-live="polite" for new messages, aria-live="assertive" for errors
- **Status Updates:** Announce typing indicators, message status changes to screen readers

**Alternative Text:**
- **Meaningful Images:** Descriptive alt text (e.g., "Photo of sunset over mountains")
- **Decorative Images:** alt="" (empty, screen readers skip)
- **Avatars:** alt="[User name] avatar"
- **Icons:** aria-label on icon buttons

**Form Accessibility:**
- **Labels:** Proper <label> associations with inputs (for or aria-labelledby)
- **Required Fields:** aria-required="true" on required inputs
- **Error Messages:** aria-invalid="true" + aria-describedby pointing to error message
- **Help Text:** aria-describedby for supplementary information

**Touch Target Sizing:**
- **Mobile:** Minimum 44x44px (Apple HIG), 48x48px preferred (Material Design)
- **Desktop:** Minimum 36x36px for clickable areas
- **Spacing:** Adequate spacing between targets (8px minimum)

**Motion & Animation:**
- **Reduced Motion:** Respect prefers-reduced-motion media query
- **When Enabled:** Disable decorative animations, keep functional animations (page transitions)
- **Essential Motion Only:** Loading spinners, progress indicators remain

**Testing Strategy:**

**Automated Testing:**
- **Lighthouse:** Run on every build, target 90+ accessibility score
- **axe DevTools:** Component-level testing during development
- **CI/CD:** Accessibility tests block PRs with violations

**Manual Testing:**
- **Keyboard Navigation:** Test all user journeys with keyboard only (no mouse)
- **Screen Reader:** Test critical paths with:
  - VoiceOver (Mac, iOS)
  - NVDA (Windows)
  - TalkBack (Android)
- **Color Blindness:** Test with simulators for all color blindness types
- **Zoom:** Test at 200% browser zoom to ensure layout doesn't break

**Compliance Validation:**
- Accessibility checklist for each epic during code review
- User testing with people who use assistive technologies
- Quarterly accessibility audits

**Rationale:** WCAG 2.1 Level AA ensures the telegram clone is usable by everyone, meets legal requirements, and demonstrates commitment to inclusive design. Automated testing catches most issues, manual testing ensures quality user experience.

---

## 9. Implementation Guidance

### 9.1 Completion Summary

**✅ UX Design Specification Complete!**

**What We Created Together:**

**1. Design System Foundation**
- **Approach:** Custom design system built with styled-components for pixel-perfect Telegram replication
- **Components:** 45 custom components (15 primitives, 12 messaging-specific, 8 layout, 10 advanced)
- **Rationale:** Total control for performance optimization, zero bloat, authentic Telegram UX

**2. Visual Foundation**
- **Color System:** Telegram's exact palette (#2AABEE primary, semantic colors for success/error/warning)
- **Typography:** System font stack (optimal performance), 6-level type scale
- **Spacing:** 4px base unit, 8-level spacing scale, Telegram's layout dimensions
- **Interactive Tokens:** Hover states, focus rings, shadows defined

**3. Design Direction**
- **Layout:** Three-panel desktop (320px | flex | 320px), bottom nav mobile
- **Hierarchy:** Balanced density, message-centric focus
- **Visual Style:** Minimal to balanced, subtle elevation, 8-12px rounded corners
- **Performance Focus:** Smooth 60fps animations, <100ms message delivery perceived through instant feedback

**4. User Journey Flows**
- **5 Complete Flows:** Onboarding, group creation, media sharing, cross-device sync, channel scheduling
- **UX Details:** Screen-by-screen animations (with timing), state transitions, error handling, success feedback
- **Performance Callouts:** <50ms sync latency, <100ms message delivery, smooth transitions

**5. UX Pattern Decisions (10 Categories)**
- **Buttons:** Telegram standard hierarchy (filled primary, outlined secondary, text tertiary, red destructive)
- **Feedback:** Toast notifications (success 3s, error 5s), contextual loading states
- **Forms:** Floating labels, on-blur validation, clear error/success states
- **Modals:** Platform-adaptive (centered desktop, bottom sheets mobile)
- **Navigation:** Active state highlighting, stack-based mobile, deep linking
- **Empty States:** Contextual (illustrations for major, text for minor)
- **Confirmations:** Selective (confirm irreversible, undo for reversible)
- **Notifications:** Multi-channel (push background, banner foreground, badge counts)
- **Search:** Instant with 300ms debounce, filters, advanced operators
- **Date/Time:** Relative/absolute hybrid (today = time, older = date)

**6. Responsive Strategy**
- **Breakpoints:** Mobile (<768px), Tablet (768-1023px), Desktop (1024px+)
- **Adaptations:** Three-panel → two-panel → single-column
- **Mobile Gestures:** Swipe back, swipe for actions, long-press menus, pull-to-refresh
- **Performance:** Code splitting, lazy loading, virtual scrolling

**7. Accessibility Compliance**
- **Target:** WCAG 2.1 Level AA
- **Coverage:** Color contrast, keyboard nav, ARIA labels, screen readers, touch targets
- **Testing:** Automated (Lighthouse, axe) + manual (keyboard, screen readers, zoom)

**Your Interactive Deliverables:**

✅ **ux-design-specification.md** - Complete UX design document (this file)
✅ **ux-color-themes.html** - Interactive color system with:
  - All Telegram colors with hex codes and usage
  - Light mode and dark mode palettes
  - Live component examples (buttons, inputs, cards, alerts, message bubbles)
  - Copy-paste ready design tokens for styled-components

✅ **ux-design-directions.html** - 5 interactive screen mockups:
  - Desktop: Three-panel chat view
  - Desktop: Channel view
  - Mobile: Chat list with bottom nav
  - Mobile: Chat view
  - Settings screen

✅ **ux-component-showcase.html** - Interactive demo of all 45 components:
  - All 15 core primitives with states and variants
  - All 12 messaging-specific components with examples
  - Layout components overview
  - Advanced components with performance specs
  - Copy-paste ready code examples

**What Happens Next:**

**Immediate:**
- Designers can create high-fidelity mockups using these specifications
- Developers can implement with clear UX guidance, animations, and component specs
- All design decisions are documented with rationale for future reference

**Next Phase (Architecture):**
- Architect will use this UX specification to inform technical architecture
- Component architecture will map to these 45 UX components
- Performance requirements (<100ms latency, <2s load) will drive technical decisions

---

## Appendix

### Related Documents
- Product Requirements: `PRD.md`
- Product Brief: `product-brief-telegram-clone-2025-11-04.md`

### Core Interactive Deliverables

This UX Design Specification was created through visual collaboration:

- **Color Theme Visualizer**: ux-color-themes.html
  - Interactive HTML showing all color theme options explored
  - Live UI component examples in each theme
  - Side-by-side comparison and semantic color usage

- **Design Direction Mockups**: ux-design-directions.html
  - Interactive HTML with 6-8 complete design approaches
  - Full-screen mockups of key screens
  - Design philosophy and rationale for each direction

### Next Steps & Follow-Up Workflows

This UX Design Specification can serve as input to:
- **Wireframe Generation Workflow** - Create detailed wireframes from user flows
- **Figma Design Workflow** - Generate Figma files via MCP integration
- **Interactive Prototype Workflow** - Build clickable HTML prototypes
- **Component Showcase Workflow** - Create interactive component library
- **AI Frontend Prompt Workflow** - Generate prompts for v0, Lovable, Bolt, etc.
- **Solution Architecture Workflow** - Define technical architecture with UX context

### Version History

| Date       | Version | Changes                         | Author |
| ---------- | ------- | ------------------------------- | ------ |
| 2025-11-04 | 1.0     | Initial UX Design Specification | BMad   |

---

_This UX Design Specification was created through collaborative design facilitation, not template generation. All decisions were made with user input and are documented with rationale._
