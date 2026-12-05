import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { injectIntl } from 'react-intl';
import { Grid } from '@material-ui/core';
import { withTheme, withStyles } from '@material-ui/core/styles';
import { SelectInput, useModulesManager, useTranslations } from '@openimis/fe-core';
import { defaultFilterStyles } from '../utils/styles';
import { ApprovalStatusPicker } from '../pickers/ConstantPickers';
import { fetchApprovalFlows } from '../actions';
import { MODULE_NAME } from '../constants';

// My approvals lists only what the user can act on now (all Pending), so Status is shown on All only.
function ApprovalRequestFilter({
  classes, filters, onChangeFilters, mine,
}) {
  const dispatch = useDispatch();
  const modulesManager = useModulesManager();
  const { formatMessage } = useTranslations(MODULE_NAME, modulesManager);
  const flows = useSelector((state) => state.approval.flows);
  const filterValue = (k) => filters?.[k]?.value ?? null;

  useEffect(() => { if (!flows?.length) dispatch(fetchApprovalFlows()); }, []);

  const flowOptions = [
    { value: null, label: formatMessage('field.status.null') },
    ...(flows || []).map((f) => ({ value: f.code, label: f.name || f.code })),
  ];

  return (
    <Grid container className={classes.form}>
      {flows?.length > 0 && (
        <Grid item xs={3} className={classes.item}>
          <SelectInput
            module={MODULE_NAME}
            label="field.flow"
            options={flowOptions}
            value={filterValue('flow')}
            onChange={(value) => onChangeFilters([{
              id: 'flow', value, filter: value ? `flow_Code: "${value}"` : '',
            }])}
          />
        </Grid>
      )}
      {!mine && (
        <Grid item xs={3} className={classes.item}>
          <ApprovalStatusPicker
            withNull
            label="field.status"
            value={filterValue('status')}
            onChange={(value) => onChangeFilters([{
              id: 'status', value, filter: value ? `status: ${value}` : '',
            }])}
          />
        </Grid>
      )}
    </Grid>
  );
}

export default injectIntl(withTheme(withStyles(defaultFilterStyles)(ApprovalRequestFilter)));
