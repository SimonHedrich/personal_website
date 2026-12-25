---
title: Generative outpainting for pose estimation on partial views
summary: Stable Diffusion extends cropped images of people before pose estimation, which halves the wrongly placed keypoints near the image edges.
orgs: [hka]
type: project work
period: Summer semester 2025
end: 2025-08
tags: [Stable Diffusion, HRNet, Pose estimation]
links:
  - { label: Paper (PDF), url: "https://www.h-ka.de/fileadmin/Hochschule_Karlsruhe_HKA/Bilder_WE-ISRG/Publications/Generative_Outpainting_for_Robust_Human_Pose_Estimation_from_Partial_Views.pdf" }
  - { label: HKA project page, url: "https://www.h-ka.de/isrg/student-issues/outpainting" }
---
The Intelligent Systems Research Group at HKA runs a 3D body scanner with 16 cameras, and each of them sees only part of the person: the upper cameras miss the legs, the lower ones the head. Pose estimators trained on full-body photos handle this badly. They place shoulders, knees or ankles inside the image even when those body parts are outside the frame.

In this project work of my master's, supervised by Prof. Dr.-Ing. Astrid Laubenheimer and Matthias Möller, I built a pipeline that first adds the missing context. Each image is scaled and padded to 512 × 512 pixels on the side where the camera cuts off the body. The inpainting model of Stable Diffusion fills the padding with a plausible continuation of body and background, and HRNet then estimates the 17 COCO keypoints. Only keypoints inside the original image area count for the evaluation.

On 912 annotated images from 57 scans, precision on the visible keypoints stayed almost the same (mAP 0.908 without, 0.897 with outpainting). The share of false-positive keypoints, mostly near the image edges, fell from nearly a third to 14.5 %, about half. We published the results together as a paper at COICI 2025.
