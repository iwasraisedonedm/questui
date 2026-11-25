# Message | Tuimorphic

- URL: https://tuimorphic.com/docs/components/feedback/message
- Capture: docs/references/assets/tuimorphic-com-docs-components-feedback-message.png
- Browser: agent-browser controlled Chrome, viewport 1440 × 1000
- Capture status: page text and screenshot captured

## Rendered page text

Tuimorphic

Tuimorphic

Search

⌘K

DocumentationGitHubnpm

Getting StartedInstallationTheming

Components

Actions

ButtonActionButtonActionBar

Form Controls

InputTextAreaSelectCheckboxRadioToggleSliderComboBoxDatePicker

Layout

CardCardDoubleGridDividerAccordionTabsSidebarLayout

Navigation

NavigationMenuBreadCrumbs

Overlays

DialogDrawerPopoverTooltip

Feedback

AlertMessageBadgeProgressLoader

Data Display

TableCodeBlockTreeView

Typography

HeadingTextLabelCode

Misc

Avatar

On this pageImport

# Message

Chat-style message bubbles with MS-DOS terminal aesthetics.

## Import

```
import { Message, MessageList } from 'tuimorphic';
```

## Usage

The Message component displays chat-style messages with rectangular speech bubbles and triangular pointers.

System

◀

Welcome to the terminal interface.

```
<Message position="left" author="Alice" timestamp="10:30 AM">
  Hello! How are you?
</Message>
```

## Props

### Message

PropTypeDefaultDescription

childrenReact.ReactNode-Message content (required)

position'left' | 'right''left'Position of the message bubble

authorstring-Author name displayed above the message

timestampstring-Timestamp displayed below the message

classNamestring-Additional CSS class names

### MessageList

PropTypeDefaultDescription

childrenReact.ReactNode-Message components to render

classNamestring-Additional CSS class names

## Variants

### Left Position (Sender)

```
<Message position="left" author="Alice" timestamp="10:30 AM">
  Hello! How are you?
</Message>
```

### Right Position (Receiver)

```
<Message position="right" author="Bob" timestamp="10:31 AM">
  I'm doing great, thanks!
</Message>
```

### Conversation Layout

Alice

◀

Hello! How are you today?

10:30 AM

Bob

I'm doing great, thanks for asking!

▶

10:31 AM

Alice

◀

Wonderful! Have you seen the new terminal UI components?

10:32 AM

Bob

Yes! They look amazing. The retro aesthetic is perfect.

▶

10:33 AM

Alice

◀

Agreed! The box-drawing characters add a nice touch.

10:34 AM

```
<MessageList>
  <Message position="left" author="Alice" timestamp="10:30 AM">
    Hello! How are you?
  </Message>
  <Message position="right" author="Bob" timestamp="10:31 AM">
    I'm doing great, thanks!
  </Message>
  <Message position="left" author="Alice" timestamp="10:32 AM">
    That's wonderful to hear!
  </Message>
</MessageList>
```

### Without Author

```
<Message position="left" timestamp="10:30 AM">
  Anonymous message
</Message>
```

### Without Timestamp

```
<Message position="left" author="System">
  This is a system message.
</Message>
```

Previous

Alert

Next

Badge

### On this page

ImportUsagePropsMessageMessageListVariantsLeft Position (Sender)Right Position (Receiver)Conversation LayoutWithout AuthorWithout Timestamp
