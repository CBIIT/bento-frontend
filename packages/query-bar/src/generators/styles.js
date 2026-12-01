/**
 * Generate the default styling for the component
 */
export default () => ({
  queryWrapper: {
    backgroundColor: '#FFFFFF',
    padding: '5px 15px 15px 27px',
    overflowY: 'auto',
    borderBottom: '1px solid #B0B0B0',
    boxShadow: 'inset 0 4px 6px -1px rgba(0, 0, 0, 0.25)',
  },
  queryContainer: {
    marginLeft: 5,
    position: 'relative',
    lineHeight: '2.4em',
    fontFamily: 'Nunito',
    fontSize: '12px',
    color: '#000000',
  },
  filterName: {
    textTransform: 'uppercase',
    padding: '3px 6px 3px 6px',
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
  },
  filterCheckboxes: {
    padding: '3px 6px 3px 6px',
    borderRadius: 5,
    fontSize: 12,
    fontWeight: 600,
    border: '0.5px solid #646464',
    width: 'fit-content',
    backgroundColor: '#fff',
    cursor: 'pointer',
  },
  bracketsOpen: {
    fontSize: 20,
    fontFamily: 'Nunito',
    color: '#646464',
    marginRight: 3,
    fontWeight: 600,
  },
  bracketsClose: {
    fontSize: 20,
    fontFamily: 'Nunito',
    color: '#646464',
    marginLeft: 3,
    fontWeight: 600,
  },
  ellipsis: {
    fontFamily: 'Nunito',
    fontWeight: 600,
    fontSize: 10,
    marginLeft: 3,
  },
  operators: {
    color: '#646464',
    marginLeft: '3px',
    marginRight: '3px',
    borderBottom: 'none',
    textDecoration: 'none',
    fontSize: 10,
    fontWeight: 'bold',
  },
  clearQueryButton: {
    fontWeight: 600,
    fontSize: '12px',
    color: '#fff',
    borderRadius: '5px',
    fontFamily: 'Nunito',
    boxSizing: 'border-box',
    backgroundColor: '#646464',
    textTransform: 'capitalize',
    border: '1px solid #B4B4B4',
    padding: '1px 5px 0px 6px',
    '&:hover': {
      backgroundColor: '#646464',
    },
  },
  divider: {
    padding: '0 0 3px 0',
    fontSize: '23px',
    borderRight: '1px solid #969696',
    marginLeft: 7,
  },
  /* Custom Styling by Project */
  localFind: {
    color: '#7AA6B6',
  },
  localFindBackground: {
    backgroundColor: '#E4ECE9',
  },
  facetSectionCases: {
    color: '#7AA6B6',
  },
  facetSectionCasesBackground: {
    backgroundColor: '#E4ECE9',
  },
  facetSectionFiles: {
    color: '#E636E4',
  },
  facetSectionFilesBackground: {
    backgroundColor: '#F5C3F1',
  },
  facetSectionDiagnosis: {
    color: '#307F9C',
  },
  facetSectionDiagnosisBackground: {
    backgroundColor: '#98D6EC',
    border: '1px solid #646464',
  },
  facetSectionGeneticanalysis: {
    color: '#9D6C00',
  },
  facetSectionGeneticanalysisBackground: {
    backgroundColor: '#FFDA8A',
    border: '1px solid #646464',
  },
  facetSectionDemographics: {
    color: '#358778',
  },
  facetSectionDemographicsBackground: {
    backgroundColor: '#A2E0D2',
    border: '1px solid #646464',
  },
  facetSectionSurvival: {
    color: '#9852DC',
  },
  facetSectionSurvivalBackground: {
    backgroundColor: '#CEA3F8',
    border: '1px solid #646464',
  },
  facetSectionTreatment: {
    color: '#187665',
  },
  facetSectionTreatmentBackground: {
    backgroundColor: '#91B6AF',
    border: '1px solid #646464',
  },
  facetSectionTreatmentresponse: {
    color: '#862405',
  },
  facetSectionTreatmentresponseBackground: {
    backgroundColor: '#DDA0A0',
    border: '1px solid #646464',
  },
  facetSectionSamples: {
    color: '#307F9C',
  },
  facetSectionSamplesBackground: {
    backgroundColor: '#98D6EC',
    border: '1px solid #646464',
  },
  facetSectionStudy: {
    color: '#9D6C00',
  },
  facetSectionStudyBackground: {
    backgroundColor: '#FFDA8A',
    border: '1px solid #646464',
  },
  facetSectionDatacategory: {
    color: '#307F9C',
  },
  facetSectionDatacategoryBackground: {
    backgroundColor: '#98D6EC',
    border: '1px solid #646464',
  },
  facetSectionSequencinglibrary: {
    color: '#9D6C00',
  },
  facetSectionSequencinglibraryBackground: {
    backgroundColor: '#FFDA8A',
    border: '1px solid #646464',
  },
  localFindAssociatedIdsBackground: {
    backgroundColor: '#F6A700',
  },
  localFindAssociatedIdsText: {
    color: '#B36B00',
  },
});
