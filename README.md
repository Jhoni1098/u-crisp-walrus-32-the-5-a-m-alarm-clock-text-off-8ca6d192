# The 5 A.M. Alarm Clock Text-Off

[![Make.fun](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Jhoni1098/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/Jhoni1098/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192)

## The entry

> Good morning! Yesterday-you set me for 5 A.M. and future-you will thank me, so present-you is outvoted two to one.

## Why it works

No snooze-button material. The clock is cheerful and faintly smug because it
is not acting alone: yesterday-you ordered this wake-up, future-you will be
grateful for it, and present-you -- the only one objecting -- loses the vote
two to one. It is one short text-message line, it names 5 A.M., it ends with
a period, and the punch lands on the first read with nothing to work out.

## How to run

```sh
node main.ts
```

Node 22.18 or later runs the TypeScript directly (on Node 22.6-22.17 use
`node --experimental-strip-types main.ts`). The program validates the line
(1-140 characters, single line, ends with a period, mentions 5 A.M., clean
UTF-8), writes it to `/output/entry.txt`, then reads the file back and checks
it matches exactly. Node standard library only; no dependencies.
