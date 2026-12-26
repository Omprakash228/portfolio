---
title: I saw this tree on Instagram, so I made it in Blender
description: "Rebuilding a few seconds of an Instagram reel in Blender: the tree, 35,000 flowers, the sky, some butterflies and birds, and the compositing that tied it together."
tag: 3D
date: 2026-12-26
draft: false
---

It was 2 a.m. and I was doomscrolling. Then I hit a reel by [@zaczaclee](https://www.instagram.com/reel/DePC0GQqK71/), and a few seconds of it stuck with me: a lone tree with orange autumn leaves, standing over a field of purple flowers, under a big blue sky full of clouds.

A normal person would have saved it and kept scrolling. I opened Blender and tried to recreate the shot.

![My final render: a lone tree with golden leaves above a field of purple flowers, with birds and butterflies under a cloudy sky](./final-render.png)

This post goes through how I built it. If you'd rather watch, I made a breakdown video on YouTube: [I Saw This Tree on Instagram, So I Made It in Blender](https://youtu.be/rtrnni1eJp8). The final render is [here](https://youtube.com/shorts/hs8JR9Pt4A8).

## The tree

The tree is the main thing in the shot, so I started there. In the reference, the trunk goes up and the branches spread out wide at the top.

My first try was [Treets](https://stacheobj.gumroad.com/l/treets), an add-on by Stache. I've followed Stache for a long time and learned a lot from his videos. Treets gives you a lot of control over how a tree grows, but no matter what I changed, the branches kept growing up instead of spreading out. It's still in beta, so loading and changing trees was also slow. I like the idea, and I'll come back to it.

Next I looked through polygoniq's trees. I have the [botaniq](https://superhivemarket.com/products/botaniq-trees) lite pack. Lots of great trees, just not this shape.

In the end I found a free [Keyaki (Japanese zelkova) model on CGTrader](https://www.cgtrader.com/free-3d-models/plant/bush/keyaki-japanese-zelkova-775270e3-a438-44ec-8fc1-cff9eb85f35b). It already had the wide crown I was after.

For the leaves, I added two Hue/Saturation nodes to the leaf material: one for a green version and one for an orange version. Then I blended the two with a gradient along the tree's height, plus a noise texture for some variation.

![The leaf material's node tree: two Hue/Saturation nodes blended with a height gradient and a noise texture](./leaf-material.png)

## The field

The field is a single ground plane, split into three parts with vertex groups:

- **Front:** purple flowers
- **Back:** bushes behind the tree
- **Trees:** trees

I weight painted each group to control how dense it gets. The flowers are thick near the camera and thinner further back.

The plants are from botaniq, scattered with polygoniq's [engon](https://superhivemarket.com/products/engon) add-on as particle systems. There are four flower systems in the front, about 35,000 flowers in total, and about 600 bushes in the back.

botaniq's wind setup makes the plants sway.

The camera has depth of field focused on the tree, so the flowers closest to the camera are blurred.

## The sky

The sky is just a plane with a cloud image on it, placed far behind the tree. I added a Hue/Saturation node to its material so the colors match the rest of the scene.

The lighting comes from an HDRI, set up with the [Easy HDRI](https://codeofart.gumroad.com/l/EasyHDRI) add-on. I turned on Film > Transparent in the render settings, so the HDRI still lights the scene but doesn't show up in the render. The cloud plane is what you actually see.

Everything is rendered in Cycles.

## Butterflies and birds

The butterflies and birds come from the [Spyderfy](https://superhivemarket.com/products/spyderfy-bug-system-add-on) add-on. It sets them up as particle systems, so I had one for butterflies and one for birds: 10 butterflies and 6 birds.

There are three butterfly models and a crow model, each rigged so the wings flap.

At first the birds just wandered around. I gave them a goal, an empty they fly toward, so they actually go somewhere. Then I changed their start and end frames so they enter and leave the shot at the right time.

## Compositing

For the final look, I used Blender's built-in node groups in the compositor: Tune Image for overall contrast, brightness and color, then film grain, chromatic aberration and a vignette, with a Hue/Saturation node at the end.

None of these do much on their own. Together, they make the render feel a lot more like a real photo.

![The compositor node tree: Tune Image, film grain, chromatic aberration, vignette and a final Hue/Saturation node](./compositor-nodes.png)

## The result

Here's the reference and my render, side by side.

![A frame from @zaczaclee's reel next to my final render in Blender](./reference-vs-render.jpg)

Turns out, doomscrolling isn't that bad after all.

Original reel by [@zaczaclee](https://www.instagram.com/reel/DePC0GQqK71/). Breakdown video: [I Saw This Tree on Instagram, So I Made It in Blender](https://youtu.be/rtrnni1eJp8).