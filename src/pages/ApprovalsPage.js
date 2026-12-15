import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { makeStyles } from '@material-ui/styles';
import { Paper, Grid, Tab } from '@material-ui/core';
import {
  Helmet, useTranslations, useModulesManager,
} from '@openimis/fe-core';
import { APPROVALS_TAB_CONTRIBUTION_KEY, MODULE_NAME } from '../constants';
import ApprovalRequestSearcher from '../components/ApprovalRequestSearcher';

const useStyles = makeStyles((theme) => ({
  page: theme.page,
  paper: { ...theme.paper.paper, margin: 0, marginBottom: theme.spacing(2) },
  tableTitle: theme.table.title,
  tabs: { display: 'flex', alignItems: 'center', flexWrap: 'nowrap', overflowX: 'auto' },
  selectedTab: { borderBottom: '4px solid white', minWidth: 'auto' },
  unselectedTab: { borderBottom: '4px solid transparent', minWidth: 'auto' },
}));

const TABS = [['mine', 'approvals.tab.mine'], ['all', 'approvals.tab.all']];

function ApprovalsPage() {
  const classes = useStyles();
  const modulesManager = useModulesManager();
  const { formatMessage } = useTranslations(MODULE_NAME, modulesManager);
  const [tab, setTab] = useState('mine');
  const rights = useSelector((s) => s.core?.user?.i_user?.rights ?? []);
  const extraTabs = (modulesManager.getContribs(APPROVALS_TAB_CONTRIBUTION_KEY) || [])
    .filter((c) => !c.filter || c.filter(rights));
  const extra = extraTabs.find((c) => c.value === tab);

  return (
    <div className={classes.page}>
      <Helmet title={formatMessage('approvals.page.title')} />
      <Paper className={classes.paper}>
        <Grid container className={`${classes.tableTitle} ${classes.tabs}`}>
          {TABS.map(([value, label]) => (
            <Tab
              key={value}
              value={value}
              label={formatMessage(label)}
              selected={tab === value}
              className={tab === value ? classes.selectedTab : classes.unselectedTab}
              onChange={(e, v) => setTab(v)}
            />
          ))}
          {extraTabs.map((c) => (
            <Tab
              key={c.value}
              value={c.value}
              label={c.label}
              selected={tab === c.value}
              className={tab === c.value ? classes.selectedTab : classes.unselectedTab}
              onChange={(e, v) => setTab(v)}
            />
          ))}
        </Grid>
      </Paper>
      {/* One Searcher at a time, so both share the `requests` slice. */}
      {extra && <extra.component />}
      {!extra && (tab === 'mine' ? <ApprovalRequestSearcher mine /> : <ApprovalRequestSearcher />)}
    </div>
  );
}

export default ApprovalsPage;
