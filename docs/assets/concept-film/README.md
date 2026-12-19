# BRIDGE concept film

**Comparing cell preparations for Parkinson’s disease** · English narration and research notes · 3 minutes

[Film (720p)](bridge-concept-film.mp4) · [English subtitles](bridge-concept-film.en.srt)

The two vials, protocols and query cells are illustrative. The film uses the BRIDGE v5 developmental reference. No experimental batch was assessed, no therapy was ranked, and no prediction of clinical benefit is made.

## 00:00 · Two vials, one question

These two vials look alike. How different could the cells inside them be? Several teams are developing cell therapies for Parkinson’s disease. After transplantation, the aim is for cells to mature into dopamine-producing neurons of the midbrain. Each vial holds a mixture. Which one has the cells we’re looking for?

## 00:21 · The human developmental reference

BRIDGE gives us a common point of comparison. The developing human brain. We start with five datasets, including our own from the Chen Lab. They capture gene activity in over three hundred thousand cells and nuclei. The samples span gestational weeks five through twenty-five.

## 00:39 · Building the tree

Where did each cell come from? Which genes were active? We group cells by brain region and developmental stage. We connect these states using known developmental relationships. Watch what happens in BRIDGE when we switch from region to stage. The tree shows possible paths, without tracing individual cells.

## 01:01 · From RNA to position and maturity

Now let’s follow one cell from a culture. Its RNA suggests a position along two axes of the developing brain. How mature is it? Time in a dish doesn’t tell us that on its own. BRIDGE combines twenty-four estimates of developmental time with a separate measure of cellular progress. We calibrate the result in reference weeks.

## 01:23 · Reading a match

Our example cell resembles a midbrain progenitor. But which kind? BRIDGE finds the fifty-one nearest reference cells in that region and stage. Closer matches carry more weight. It looks most like an early cell from a region called the midbrain floor plate. That matters because, in development, some of these progenitors give rise to dopamine neurons. A match describes the cell today. Its future is still uncertain. BRIDGE also checks for support across donors. Weak matches can stay unresolved.

## 01:56 · Inside the BRIDGE agent

Now ask the BRIDGE agent, “What did our differentiation protocol produce?” Which cell types are present? How mature are they, and what might they become? The agent reads the sample context and protocol, then plans which evidence to retrieve. Analysis tools report cell composition and maturity. The agent connects these measurements to published studies.

## 02:19 · What might these cells become?

In this illustration, floor plate progenitors match reference cells around week nine, and neuroblasts around week ten. Could those progenitors become dopamine neurons? The agent checks for markers linked to dopamine neuron yield in earlier graft studies. To find out what the cells actually become, we’d need to follow them over time.

## 02:40 · Comparing protocols

How does our protocol compare with others? At comparable stages, do we see more floor plate progenitors? Are they more mature? Does the difference hold across batches? Two vials can look identical. Now we can compare the cells inside, and decide what to test next.

---

## What the visuals represent

The vials, protocols, query cells and the 8.8 and 9.8 reference weeks are illustrative.
The developmental tree, the 51 nearest reference cells, the support count at 01:52 and
the model weights come from the BRIDGE v5 reference, which is not distributed with this repository. A parent–child
link on the tree is a curated developmental relationship, not traced ancestry. The agent
scene is a scripted example.

## Research behind the film

The opening is informed by early studies of cell replacement in Parkinson’s disease, including [Tabar et al., Nature (2025)](https://www.nature.com/articles/s41586-025-08845-y) and [Sawamoto et al., Nature (2025)](https://www.nature.com/articles/s41586-025-08700-0). The vials do not represent either clinical product.

The link between the midbrain floor plate and dopaminergic development is supported by [Bonilla et al., Glia (2008)](https://pubmed.ncbi.nlm.nih.gov/18351630/). Human fetal midbrain data are discussed in [Birtele et al., Development (2022)](https://pubmed.ncbi.nlm.nih.gov/36305490/).

At 02:30, the agent examines two lines of preclinical evidence. [Xu et al., Journal of Clinical Investigation (2022), Fig. 7](https://www.jci.org/articles/view/156768) studied CLSTN2 and PTPRO in mouse graft experiments. [Kirkeby et al., Cell Stem Cell (2017), Fig. 2](https://pubmed.ncbi.nlm.nih.gov/28094017/) examined associations between batch-level gene expression, including EN1 and PAX8, and graft outcomes in rats. These studies motivate follow-up questions. They do not determine an individual cell’s fate.
