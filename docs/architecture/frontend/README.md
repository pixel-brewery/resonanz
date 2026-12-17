# Angular frontend

The renderer uses standalone Angular components, OnPush, Signals, Signal Forms and
the shared Model-View-Presenter implementation of `@pixel-brewery/presenter-angular`.
Markup, TypeScript and SCSS live in matching files. Public Mosaik Angular components
supply controls, Reicon/provider icons and the Soho-based Resonanz light/dark themes.
AppearanceService follows the system or a saved preference.

## Views and presenters

Every screen, surface and dialog under `apps/renderer/src/views` is a View: a
standalone OnPush component that `extends View<XViewPresenter>`, provides its
presenter with `provideViewPresenter()` (or the class plus `VIEW_PRESENTER` when
child views reach the same presenter) and has an empty class body. The View
initializes the presenter on mount and disposes it on destruction.

- Presenters under `apps/renderer/src/presenters` extend `ViewPresenter`, hold the
  screen state in signals and expose every template action as a `command`. Templates
  bind click actions with `[presenterCommand]`/`[presenterCommandParameter]`;
  outputs of local components and modifier keys call `command.execute(...)`.
  Commands wrap the existing asynchronous operations without the busy gate of
  `asyncCommand`, so buttons keep their previous enabled/disabled states.
- Tab children (Ring, Analysis, Questions, Recovery) and AssistantLoginView have
  their own presenters that expose the page presenter as `page`.
- Root stores in `apps/renderer/src/services` (`ShellStore`, `CaptureStore`,
  `LibraryStore`, `PlaybackStore`, `UpdateStore`, …) own state shared across views;
  presenters expose them to templates.
- DOM coordination lives in directives under `components/`, display transforms in
  pipes (`translate` with positional parameters, `message`, `localeNumber`,
  `localeDate`, `durationLabel`, `dueLabel`, `languageName`, `duration`).
- Dialogs have their own View and presenter under `views/dialogs` and
  `presenters/dialogs`. A root feature service (`SessionDeletionDialog`,
  `ConfirmationDialog`) opens them through Mosaik's `DialogService`
  (`provideDialogs()` in the shell configuration) while the owning presenter's
  signal stays the source of truth; Escape and backdrop attempts route to the
  owner's cancel decision. The capture panel stays an inline View because its
  intrinsic height sizes the native tray window.
- Reusable presentational components under `components/` stay plain components
  with inputs and outputs.

## Feature ownership

- ShellStore owns navigation, the shared capture panel, native tray projection and
  which surfaces show the toolbar and status bar.
- CaptureStore composes existing recording/live owners; views never create a
  second recorder for previews or tray mode.
- LibraryViewPresenter projects summaries/details, full-text matches, measured waveforms,
  grouped sessions, stage-specific previews, weekly items and validated topic threads.
- SessionViewPresenter owns one session, player, selection, source context and pending run
  across Ring, Analysis and Questions views.
- VoiceViewPresenter coordinates saved-session dictation or the existing live conversation
  owner. Its operation identity prevents question text from changing source content.
- SettingsViewPresenter owns validated non-secret settings and correlated account flows.
  Debounced saves preserve edits; interface language has a narrow save path that
  remains available during capture.
- OnboardingViewPresenter extends SettingsViewPresenter with an explicitly started microphone preview.
- MiniRecorderProjection sends a coalesced view of the existing capture to Main.
  A separate passive bootstrap renders MiniRecorderView without workspace, media,
  account or storage initialization.

## Window chrome, notifications and playback

The workspace follows Symphony's window chrome. `ShellView` renders one unified
window toolbar above the routed workspace: back/forward (`NavigationHistory`), the
current screen's title and subtitle, and its contextual actions. Screens hand these
to the toolbar through `WindowToolbarDirective` on an `ng-template`
(`WindowToolbar` keeps owned registrations, so a late-destroyed screen cannot clear
its successor). Library and Session register their toolbars; Voice, Settings and
Onboarding keep their own title bars. Every title bar carries
`part="window-drag-region"`; one global rule makes all of it drag the window and
exempts only controls (buttons, fields, tabs, menus, `part="window-no-drag"`).

The workspace navigation, library preview and Ring, Analysis, Questions and Recovery
side panes use the public Mosaik Split control. `SplitLayoutDirective` restores
device-local pane preferences after the control has measured its panels; Mosaik
owns dragging, keyboard interaction and the minimum/maximum sizes. Locked panes
retain pixel widths. Initialization, temporary focus-mode collapse and window
resizing do not overwrite the user's preference. A size saved in a larger window
cannot collapse the other pane when restored in a compact window. These preferences
are optional local UI state, outside session files and native settings.

Window frames, toolbars, pane headings and main pane controls stay fixed. Session
lists, preview content, analysis, transcript entries, question history and evidence
each have an explicitly bounded vertical scroll body. The navigation scrolls its organization and collections; Settings pins its search and bottom actions around the navigation.
Dialogs pin confirmation buttons around their scroll body. Voice uses one response
scroll body instead of separate question/answer/quote scrollers. Ring and Voice
visualizations size against their actual stage width and height. Long source text
wraps, and evidence selection only scrolls the transcript body.

`StatusBarView` spans the bottom of the window on every surface except setup:

- the running capture (recording dot, elapsed time, live-conversation stage, pause,
  resume, stop, interrupt and mute) while the capture panel is closed;
- the mini player (`PlaybackStore`) for any playback: a session recording on the
  shared `AudioPlayer` or text read by the system voice. It pauses/resumes, stops and
  opens the playing session. Plain playback and reading continue while the person
  navigates; an excerpt or the 90-second digest pauses with its session screen
  because its clip bounds belong there. Starting a capture pauses playback;
- the notification bell with today's notices (`NotificationHistory`), the version
  and the update control (`UpdateStore`): download with a progress ring, then
  restart. Settings → Updates shows the same state and checks on request.

`NotificationService` replaces banners above the workspace. `LibraryStore.report`
and update/session states become a toast at the bottom left (Mosaik `ToastService`
behind the `NOTIFICATION_TOASTS` binding) plus an entry in the bell. Notices that
arrive in the background stay unread. Application errors keep their stable message
key as the title; external text stays content. A persisted session error is
reported once per window lifetime. The silence reminder floats above the status
bar instead of pushing the workspace down.

[Reusable components](components.md) render inputs and emit selection/actions. They
have no Synapse, filesystem, credential, persistence or capture ownership. Structured
claims/evidence stay in shared contracts; session-to-visual projections stay outside
the drawing components. The renderer calls only the typed preload API.

## Language

[Theming](theming.md) records the owner-approved export and shared provider.

[Internationalization](internationalization.md) follows the established Mosaik translation
registry/facade approach. English and German are complete flat tables. English is
the default; native menus use the same catalogs. UI preference is independent of
speech locale/voice and never rewrites existing transcripts or AI results.

## Accessibility and lifecycle

Marker shape carries meaning without color alone. Interactive SVG chapters/markers
support keyboard actions; segmented tabs use roving arrow/Home/End focus. Modal focus
handling traverses Mosaik shadow roots, traps Tab, handles Escape and restores focus.
Ring animation respects reduced-motion preferences. Light/dark modes use the owner-approved Theme Editor export through public Mosaik tokens.

Do not remount capture owners to change language/theme/layout. Clean up only owned
subscriptions, timers, media and operations. Source/package E2E verifies native paths;
controlled preview data is visual evidence rather than successful AI inference.
